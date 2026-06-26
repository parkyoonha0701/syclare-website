export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#EDEBE7]">
      <video
        className="block w-full h-auto"
        src="/syclare-concept-video-trial.mp4"
        autoPlay
        muted
        loop
        playsInline
        controls={false}
      />
    </section>
  );
}
