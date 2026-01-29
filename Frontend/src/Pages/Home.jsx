import React from "react";
import CategoryCard from "../Components/CategoryCard";
import Navbar from "../Components/Navbar";
import VideoCard from "../Components/VideoCard";
import Footer from "../Components/Footer";
import Specialties from "../Components/Specialities";
import ServiceCards from "../Components/ServiceCards";
import HomeCard2 from "../Components/HomeCard2";
import HomeCard1 from "../Components/HomeCard1";

const Home = () => {
	return (
		<>
		<Navbar/>
			<section className="relative overflow-hidden bg-[#D1E9FE]">
				<div
					className="absolute inset-0 opacity-30"
					style={{
						backgroundImage: "url(/lightBG.jpg)",
						backgroundSize: "cover",
						backgroundPosition: "center",
					}}
				/>
				<div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
					<div className="grid items-center gap-10 md:grid-cols-2">
						<div className="text-left">
							<p className="inline-flex items-center rounded-full bg-white/70 px-3 py-1 text-sm font-semibold text-slate-700">
								Remove Doubts • 24/7 Care
							</p>
							<h1 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
								Free Doctor Consultation
								<span className="block text-slate-700">from verified experts</span>
							</h1>
							<p className="mt-4 text-slate-700">
								Private video consultations with specialists. Book in seconds and
								get reliable medical advice instantly.
							</p>
							<p className="mt-2 text-slate-700">Starts at just Rs.299</p>
							<div className="mt-6 flex flex-wrap gap-3">
								<a
									href="/patient-dashboard/book-appointments"
									className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow hover:bg-slate-800"
								>
									Book Appointment
								</a>
								<a
									href="/consultation/general"
									className="rounded-lg border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-white"
								>
									Start Video Consult
								</a>
							</div>
							<div className="mt-8 flex items-center gap-6 text-sm text-slate-700">
								<div className="flex items-center gap-2">
									<img
										src="/doctorOnlineIcon.png"
										alt="Online doctors"
										className="h-6 w-6"
									/>
									<span>Instant availability</span>
								</div>
								<div className="flex items-center gap-2">
									<img
										src="/urgentcall.jpg"
										alt="Urgent care"
										className="h-6 w-6 rounded-full object-cover"
									/>
									<span>Urgent care support</span>
								</div>
							</div>
						</div>
						<div className="relative">
							<div className="absolute -top-6 -right-6 h-24 w-24 rounded-2xl bg-white/60 blur-sm" />
							<div className="rounded-3xl bg-white/70 p-4 shadow-xl backdrop-blur">
								<img
									src="/doctorwithNurse.png"
									alt="Doctors and nurse"
									className="w-full rounded-2xl object-cover"
								/>
								<div className="mt-4 grid grid-cols-2 gap-3 text-center text-sm">
									<div className="rounded-xl bg-[#EEF6FF] px-3 py-3">
										<p className="text-lg font-bold text-slate-900">1000+</p>
										<p className="text-slate-600">Verified Doctors</p>
									</div>
									<div className="rounded-xl bg-[#EEF6FF] px-3 py-3">
										<p className="text-lg font-bold text-slate-900">24/7</p>
										<p className="text-slate-600">Care Access</p>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="mt-12">
						<ServiceCards />
					</div>

					<div className="mt-12 rounded-3xl bg-white/70 px-6 py-8 shadow-lg backdrop-blur">
						<p className="text-center text-slate-700 mb-6 font-semibold">
							Are You Looking For:
						</p>
						<div className="flex flex-wrap justify-center gap-4">
							<CategoryCard
								title="Doctors"
								description="Book an appointment"
								active={true}
							/>
							<CategoryCard
								title="Consult"
								description="With top doctors"
								active={false}
							/>
							<CategoryCard
								title="Pharmacy"
								description="Medicine products"
								active={true}
							/>
							<CategoryCard
								title="Diagnostics"
								description="Tests & checkups"
								active={false}
							/>
						</div>
					</div>
				</div>
			</section>
			<VideoCard/>
			<Specialties/>
			<HomeCard1/>
			<HomeCard2/>
			<Footer/>
		</>
	);
};

export default Home;
