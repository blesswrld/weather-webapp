import { useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

const RainMaterial = {
    uniforms: {
        uTime: { value: 0 },
        uTexture: { value: null },
        uBlurredTexture: { value: null },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uIntensity: { value: 1.0 },
        uTint: { value: new THREE.Color(1, 1, 1) },
    },
    vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
    fragmentShader: `
    uniform float uTime;
    uniform vec2 uResolution;
    uniform float uIntensity;
    uniform vec3 uTint;
    uniform sampler2D uTexture;
    uniform sampler2D uBlurredTexture;
    varying vec2 vUv;

    vec2 DropLayer(vec2 uv, float t) {
        vec2 UV = uv;
        vec2 c = vec2(6.0, 20.0);
        vec2 grid = fract(UV * c) - 0.5;
        vec2 id = floor(UV * c);
        
        float n = fract(sin(id.x * 76.34 + id.y * 1453.7) * 76.34);
        t += n * 6.2831; 
        
        float w = UV.y * 10.0;
        float x = (n - 0.5) * 0.8; 
        x += (0.4 - abs(x)) * sin(3.0 * w) * pow(sin(w), 6.0) * 0.45;
        
        float y = -sin(t + sin(t + sin(t) * 0.5)) * 0.45;
        y -= (grid.x - x) * (grid.x - x); 
        
        vec2 dropPos = vec2(x, y);
        vec2 dropVec = grid - dropPos;
        float d = length(dropVec);
        
        float dropMask = smoothstep(0.05, 0.03, d);
        
        vec2 trailVec = vec2(grid.x - x, (fract(UV.y * 8.0) - 0.5) / 8.0);
        float dTrail = length(trailVec);
        float trailMask = smoothstep(0.015, 0.005, dTrail) * smoothstep(y, y + 0.4, grid.y); 
        
        return dropVec * dropMask + trailVec * trailMask; 
    }

    void main() {
        vec2 uv = vUv;
        vec2 screenUv = gl_FragCoord.xy / uResolution.xy;
        vec2 aspectUv = screenUv;
        aspectUv.x *= uResolution.x / uResolution.y;
        
        float t = uTime * 0.5;
        
        vec2 layer1 = DropLayer(aspectUv * 1.5, t);
        vec2 layer2 = DropLayer(aspectUv * 2.5 + vec2(0.1, 0.8), t * 1.5);
        vec2 layer3 = DropLayer(aspectUv * 4.0 + vec2(0.5, 0.2), t * 2.0);
        
        vec2 totalDistortion = (layer1 + layer2 + layer3) * uIntensity;
        float waterMask = smoothstep(0.0, 0.01, length(totalDistortion));
        
        vec2 refractedUv = uv + totalDistortion * 0.5; 
        
        vec4 blurred = texture2D(uBlurredTexture, uv);
        vec4 sharp = texture2D(uTexture, refractedUv);
        
        vec3 finalColor = mix(blurred.rgb, sharp.rgb, waterMask);
        finalColor *= uTint; 
        
        gl_FragColor = vec4(finalColor, 1.0);
    }
  `,
};

export default function RainBackground({ weatherType }) {
    const materialRef = useRef();
    const { size, viewport } = useThree();
    const [sharpTexture, blurredTexture] = useTexture([
        "/night-city.jpg",
        "/night-city-blured.jpg",
    ]);

    useFrame((state) => {
        if (materialRef.current) {
            const mat = materialRef.current;
            mat.uniforms.uTime.value = state.clock.elapsedTime;
            mat.uniforms.uResolution.value.set(size.width, size.height);

            const isRaining = weatherType === "rain" || weatherType === "storm";
            mat.uniforms.uIntensity.value = THREE.MathUtils.lerp(
                mat.uniforms.uIntensity.value,
                isRaining ? 1.0 : 0.0,
                0.05,
            );

            const targetColor = new THREE.Color(
                isRaining ? 0.7 : weatherType === "clear" ? 1.1 : 0.9,
                isRaining ? 0.8 : weatherType === "clear" ? 1.0 : 0.9,
                isRaining ? 1.0 : weatherType === "clear" ? 0.9 : 0.9,
            );
            mat.uniforms.uTint.value.lerp(targetColor, 0.05);

            if (!mat.uniforms.uTexture.value) {
                mat.uniforms.uTexture.value = sharpTexture;
                mat.uniforms.uBlurredTexture.value = blurredTexture;
            }
        }
    });

    return (
        <mesh>
            <planeGeometry args={[viewport.width, viewport.height]} />
            <shaderMaterial
                ref={materialRef}
                args={[RainMaterial]}
                transparent={true}
            />
        </mesh>
    );
}
