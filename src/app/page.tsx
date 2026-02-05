import Link from "next/link";

export default function HomePage() {
	return (
		<main className="flex min-h-screen flex-col items-center bg-gradient-to-b from-[#1DB954] to-[#3e403f] text-white">
			<div>
				<h3 className="font-mono top-0 text-6xl">
					welcome to the cool music app
				</h3>
				<h2 className="text-3xl">
					what would you like to do?
				</h2>
				<button className="btn btn-xl">
					<Link href="/layer02">
						suggest music
					</Link>
				</button>
				<button className="btn btn-xl">
					<Link href="/layer03">
						find good music
					</Link>
				</button>
			</div>
			
			<div className="hover-3d">
 				<figure className="max-w-100 rounded-2xl">
    			<img src="https://media.tenor.com/OrM9NZMBWkgAAAAM/megumin-chunchunmaru.gif" width={250} height={250} />
  				</figure>
  				<div></div>
  				<div></div>
  				<div></div>
  				<div></div>
  				<div></div>
  				<div></div>
  				<div></div>
  				<div></div>
			</div>
			<h1 className="bottom-0">
				shoutout to my goat
			</h1>
		</main>
	);
}
