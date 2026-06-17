import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, OrbitControls, Environment, Html, ContactShadows } from '@react-three/drei';

const Model = () => {
  // Load the model from public folder
  const { scene } = useGLTF('/cattl.glb');
  
  return (
    <group position={[0, -1, 0]}>
      <primitive object={scene} scale={1.5} />
      
      {/* Annotations/Points */}
      <Html position={[0, 1.5, 1]} distanceFactor={10} center>
        <div className="bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl shadow-xl border border-primary/20 cursor-pointer hover:bg-white transition-colors transform -translate-x-1/2 -translate-y-1/2 group">
          <div className="w-3 h-3 bg-primary rounded-full absolute -left-1.5 -bottom-1.5 animate-ping opacity-75"></div>
          <div className="w-3 h-3 bg-primary rounded-full absolute -left-1.5 -bottom-1.5 border-2 border-white shadow-sm"></div>
          <p className="text-xs font-bold text-gray-900 whitespace-nowrap mb-0.5">Heart & Vitals</p>
          <p className="text-[10px] text-green-600 font-semibold bg-green-50 inline-block px-1.5 py-0.5 rounded">Normal - 72 bpm</p>
        </div>
      </Html>

      <Html position={[1.5, 0.5, -1]} distanceFactor={10} center>
        <div className="bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl shadow-xl border border-blue-500/20 cursor-pointer hover:bg-white transition-colors transform -translate-x-1/2 -translate-y-1/2 group">
          <div className="w-3 h-3 bg-blue-500 rounded-full absolute -left-1.5 -bottom-1.5 animate-ping opacity-75"></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full absolute -left-1.5 -bottom-1.5 border-2 border-white shadow-sm"></div>
          <p className="text-xs font-bold text-gray-900 whitespace-nowrap mb-0.5">Udder Health</p>
          <p className="text-[10px] text-blue-600 font-semibold bg-blue-50 inline-block px-1.5 py-0.5 rounded">Excellent Yield</p>
        </div>
      </Html>

      <Html position={[-1, 1.8, -1.5]} distanceFactor={10} center>
        <div className="bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl shadow-xl border border-accent/20 cursor-pointer hover:bg-white transition-colors transform -translate-x-1/2 -translate-y-1/2 group">
          <div className="w-3 h-3 bg-accent rounded-full absolute -left-1.5 -bottom-1.5 animate-ping opacity-75"></div>
          <div className="w-3 h-3 bg-accent rounded-full absolute -left-1.5 -bottom-1.5 border-2 border-white shadow-sm"></div>
          <p className="text-xs font-bold text-gray-900 whitespace-nowrap mb-0.5">RFID Tag</p>
          <p className="text-[10px] text-accent font-semibold bg-accent/10 inline-block px-1.5 py-0.5 rounded">Verified MP-001</p>
        </div>
      </Html>
    </group>
  );
};

export const CattleModel3D = () => {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-gradient-to-br from-white to-gray-50">
      <Canvas camera={{ position: [5, 2, 5], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
        <Environment preset="city" />
        
        <Suspense fallback={<Html center><div className="text-primary font-bold animate-pulse whitespace-nowrap bg-white/80 px-4 py-2 rounded-full shadow-lg">Loading Digital Twin...</div></Html>}>
          <Model />
          <ContactShadows position={[0, -1, 0]} opacity={0.6} scale={10} blur={2.5} far={4} color="#1a4b3c" />
        </Suspense>

        <OrbitControls 
          enablePan={false} 
          enableZoom={false} 
          minPolarAngle={Math.PI / 4} 
          maxPolarAngle={Math.PI / 1.8} 
          autoRotate 
          autoRotateSpeed={0.8} 
        />
      </Canvas>

      {/* Floating Instructions */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur px-5 py-2 rounded-full border border-gray-200 shadow-md pointer-events-none z-10 flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400"><path d="M1 4v6h6"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
        <p className="text-[11px] uppercase tracking-wider text-gray-600 font-bold">Drag to rotate</p>
      </div>
    </div>
  );
};
