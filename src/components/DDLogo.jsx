// src/components/DDLogo.jsx
import * as React from "react";
import { Text3D, Center } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef, useEffect, useState } from "react";

const RotatingText = () => {
  const textRef = useRef();

  useFrame(() => {
    if (textRef.current) {
      textRef.current.rotation.y += 0.01;
      textRef.current.rotation.x += 0.01;
    }
  });

  const { viewport } = useThree();
  const baseSize = viewport.width > 6 ? 2.5 : 1.5;

  return (
    <Center>
      <Text3D
        ref={textRef}
        font="/fonts/helvetiker_regular.typeface.json"
        size={baseSize}
        height={0.9}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.09}
        bevelSize={0.02}
        bevelSegments={5}
      >
        DD
        <meshStandardMaterial color="#111" metalness={0.6} roughness={0.3} />
      </Text3D>
    </Center>
  );
};

const DDLogo = () => {
  const [height, setHeight] = useState("300px");

  useEffect(() => {
    const updateHeight = () => {
      const isMobile = window.innerWidth < 768;
      setHeight(isMobile ? "200px" : "300px");
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  return (
    <div className="w-full" style={{ height }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }} className="w-full h-full">
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <Suspense fallback={null}>
          <RotatingText />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default DDLogo;
