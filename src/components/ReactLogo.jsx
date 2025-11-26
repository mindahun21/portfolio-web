import React from 'react';
import { useGLTF, Float } from '@react-three/drei';

const ReactLogo = (props) => {
  const { nodes, materials } = useGLTF('/models/react.glb');
  return (
    <Float floatIntensity={1}>
      <group dispose={null} position={[8, 8, 0]} scale={0.01} {...props}>
        <mesh
          geometry={nodes['React-Logo_Material002_0'].geometry}
          material={materials['Material.002']}
          position={[0, 0.79, 0.18]}
          rotation={[0, 0, -Math.PI / 2]}
          scale={[5, 5, 5]}
        />
      </group>
    </Float>
  );
};
useGLTF.preload('/models/react.glb');
export default ReactLogo;
