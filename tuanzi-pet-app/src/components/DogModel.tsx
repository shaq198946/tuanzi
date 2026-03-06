import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef, useState } from 'react'
import * as THREE from 'three'

interface DogModelProps {
    onPet: () => void;
}

export function DogModel({ onPet }: DogModelProps) {
    const { scene } = useGLTF('/Meshy_AI_团子_0228111411_texture.glb')
    const groupRef = useRef<THREE.Group>(null)

    // 动画状态
    const [isBouncing, setIsBouncing] = useState(false)
    const bounceTime = useRef(0)

    // 基础浮动动画 & 点击后的弹跳反馈动画
    useFrame((state, delta) => {
        if (!groupRef.current) return;

        // 基础呼吸浮动
        const t = state.clock.getElapsedTime()
        groupRef.current.position.y = Math.sin(t * 2) * 0.05

        // 如果触发了互动，执行一个弹跳缩放
        if (isBouncing) {
            bounceTime.current += delta * 10; // 动画速度
            const scale = 1 + Math.sin(bounceTime.current) * 0.1 * Math.exp(-bounceTime.current * 0.3);
            groupRef.current.scale.set(scale, scale, scale);

            if (bounceTime.current > 10) {
                setIsBouncing(false);
                bounceTime.current = 0;
                groupRef.current.scale.set(1, 1, 1);
            }
        }
    })

    const handleClick = (e: any) => {
        e.stopPropagation() // 防止穿透点击
        if (!isBouncing) {
            setIsBouncing(true)
            onPet()
        }
    }

    return (
        <group
            ref={groupRef}
            onClick={handleClick}
            // 鼠标悬浮表现为可点击
            onPointerOver={() => document.body.style.cursor = 'pointer'}
            onPointerOut={() => document.body.style.cursor = 'auto'}
        >
            <primitive object={scene} />
        </group>
    )
}

// 预加载模型确保流畅
useGLTF.preload('/Meshy_AI_团子_0228111411_texture.glb')
