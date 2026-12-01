import { useMemo } from "react";
import {useGLTF} from '@react-three/drei';

export default function Model({url, ...props}){
    const {scene} = useGLTF(url)
    const model = useMemo(()=> scene.clone(), [scene])
    return <primitive object={model}{...props}/>
}