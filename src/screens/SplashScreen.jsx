export default function SplashScreen() {
  return (
    <div className="min-h-screen bg-jualn-navy flex flex-col items-center justify-center relative overflow-hidden">
      {/* Efek Lingkaran Animasi */}
      <div className="absolute w-64 h-64 bg-jualn-cyan rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-ping"></div>
      
      <div className="z-10 text-center animate-bounce">
        <h1 className="text-6xl font-extrabold text-white mb-2 tracking-tight">
          Jua<span className="text-jualn-cyan">Ln</span>
        </h1>
        <p className="text-jualn-cyan text-lg font-medium tracking-widest uppercase">Express</p>
      </div>
    </div>
  );
}