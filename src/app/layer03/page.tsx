import AudioPlayer from "src/components/audio-player";

export default function HomePage() {
	return (
		<main className="flex min-h-screen flex-col items-center bg-gradient-to-b from-[#1DB954] to-[#3e403f] text-white text-6xl">
			<div>
				<h1>
                    this is the page for finding the good music
                </h1>
                <h1>
                    pretend this page is finished and amazing 💔
                </h1>
				<AudioPlayer />
				<img src="https://i1.sndcdn.com/artworks-T4pvIiTahTMtzqIC-hKdQ1w-t500x500.jpg" width={250} height={250} />
			</div>
		</main>
	);
}