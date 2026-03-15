"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, Environment } from "@react-three/drei";
import * as THREE from "three";

function FloatingSphere({ position, scale, color }: { position: [number, number, number]; scale: number; color: string }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <Sphere ref={meshRef} args={[1, 64, 64]} position={position} scale={scale}>
                <MeshDistortMaterial
                    color={color}
                    attach="material"
                    distort={0.4}
                    speed={2}
                    roughness={0.2}
                    metalness={0.1}
                    transparent
                    opacity={0.6}
                />
            </Sphere>
        </Float>
    );
}

function ParticleField() {
    const count = 100;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }

    const pointsRef = useRef<THREE.Points>(null);

    useFrame((state) => {
        if (pointsRef.current) {
            pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                    args={[positions, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                color="#C9A86C"
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    );
}

export function HeroScene() {
    return (
        <Canvas
            camera={{ position: [0, 0, 8], fov: 45 }}
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
        >
            <Suspense fallback={null}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <pointLight position={[-10, -10, -5]} intensity={0.5} color="#C9A86C" />

                <FloatingSphere position={[-4, 2, -2]} scale={0.8} color="#F5F0EB" />
                <FloatingSphere position={[4, -1, -3]} scale={1.2} color="#E8DDD4" />
                <FloatingSphere position={[-2, -2, -1]} scale={0.5} color="#C9A86C" />
                <FloatingSphere position={[3, 3, -4]} scale={0.6} color="#D4BC8E" />

                <ParticleField />

                <Environment preset="studio" />
            </Suspense>
        </Canvas>
    );
}
