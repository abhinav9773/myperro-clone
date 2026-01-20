import { useGLTF } from "@react-three/drei";

export default function CollarModel(props) {
  const { scene } = useGLTF("/collar.glb");
  return <primitive object={scene} {...props} />;
}
