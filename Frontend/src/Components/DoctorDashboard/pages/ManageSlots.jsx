import React, { useState, useEffect } from "react";
import { Calendar, Clock, Plus, X } from "lucide-react";
import axios from "axios";

const ManageSlots = () => {
	const DAYS_OF_WEEK = [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday",
	];

	const API_BASE_URL = `${import.meta.env.VITE_REACT_APP_BASE_URL}`;
	const ENDPOINTS = {
		availability: `${API_BASE_URL}/availability`,
	};

	const [status, setStatus] = useState({
		loading: false,
		message: "",
		isError: false,
	});

	const [newAvailability, setNewAvailability] = useState({
		dayOfWeek: "",
		slots: [{ startTime: "", endTime: "" }],
		isRecurring: true,
		validTo: "",
	});

	const [existingAvailability, setExistingAvailability] = useState([]);

	// Fetch existing availability on component mount
	useEffect(() => {
		const fetchAvailability = async () => {
			try {
				const response = await axios.get(ENDPOINTS.availability, {
					headers: {
						Authorization: `Bearer ${localStorage.getItem("token")}`,
					},
				});
				if (response.data.success) {
					const availability = Array.isArray(response.data.data)
						? response.data.data
						: [];
					setExistingAvailability(availability);
				} else {
					setStatus({
						loading: false,
						message: response.data.error || "Failed to fetch availability",
						isError: true,
					});
				}
			} catch (err) {
				console.error("Error fetching availability:", err);
				setStatus({
					loading: false,
					message: "Error connecting to server. Please try again.",
					isError: true,
				});
			}
		};

		fetchAvailability();
	}, []);

	const handleDayChange = (e) => {
		setNewAvailability((prev) => ({
			...prev,
			dayOfWeek: e.target.value,
		}));
	};

	const handleRecurringChange = (e) => {
		setNewAvailability((prev) => ({
			...prev,
			isRecurring: e.target.checked,
			validTo: e.target.checked ? "" : prev.validTo,
		}));
	};

	const handleValidToChange = (e) => {
		setNewAvailability((prev) => ({
			...prev,
			validTo: e.target.value,
		}));
	};

	const handleSlotChange = (index, field, value) => {
		setNewAvailability((prev) => {
			const updatedSlots = [...prev.slots];
			updatedSlots[index] = {
				...updatedSlots[index],
				[field]: value,
			};
			return { ...prev, slots: updatedSlots };
		});
	};

	const addSlotField = () => {
		setNewAvailability((prev) => ({
			...prev,
			slots: [...prev.slots, { startTime: "", endTime: "" }],
		}));
	};

	const removeSlotField = (index) => {
		setNewAvailability((prev) => {
			const updatedSlots = prev.slots.filter((_, i) => i !== index);
			return { ...prev, slots: updatedSlots };
		});
	};

	const validateForm = () => {
		if (newAvailability.dayOfWeek === "" || newAvailability.dayOfWeek === null) {
			setStatus({
				loading: false,
				message: "Please select a day of the week",
				isError: true,
			});
			return false;
		}

		if (!newAvailability.isRecurring && !newAvailability.validTo) {
			setStatus({
				loading: false,
				message:
					"Please provide a valid until date for non-recurring availability",
				isError: true,
			});
			return false;
		}

		const validSlots = newAvailability.slots.every(
			(slot) => slot.startTime && slot.endTime
		);

		if (!validSlots) {
			setStatus({
				loading: false,
				message: "Please fill all time slots",
				isError: true,
			});
			return false;
		}

		return true;
	};

	const saveAvailability = async () => {
		if (!validateForm()) return;

		setStatus({
			loading: true,
			message: "Saving availability...",
			isError: false,
		});

		try {
			const response = await axios.post(
				ENDPOINTS.availability,
				{
					dayOfWeek: Number(newAvailability.dayOfWeek),
					slots: newAvailability.slots,
					isRecurring: newAvailability.isRecurring,
					validTo: newAvailability.isRecurring ? null : newAvailability.validTo,
				},
				{
					headers: {
						"Authorization": `Bearer ${localStorage.getItem("token")}`,
						"Content-Type": "application/json",
					},
				}
			);

			if (response.data.success) {
				// Reset the form
				setNewAvailability({
					dayOfWeek: "",
					slots: [{ startTime: "", endTime: "" }],
					isRecurring: true,
					validTo: "",
				});

				setStatus({
					loading: false,
					message: "Availability saved successfully!",
					isError: false,
				});

				// Refresh existing availability
				const fetchAvailability = async () => {
					try {
						const response = await axios.get(ENDPOINTS.availability, {
							headers: {
								Authorization: `Bearer ${localStorage.getItem("token")}`,
							},
						});
						if (response.data.success) {
							const availability = Array.isArray(response.data.data)
								? response.data.data
								: [];
							setExistingAvailability(availability);
						}
					} catch (err) {
						console.error("Error fetching availability:", err);
					}
				};

				fetchAvailability();

				// Clear success message after 3 seconds
				setTimeout(() => {
					setStatus((prev) => ({ ...prev, message: "" }));
				}, 3000);
			} else {
				setStatus({
					loading: false,
					message: response.data.error || "Failed to save availability",
					isError: true,
				});
			}
		} catch (err) {
			console.error("Error saving availability:", err);
			setStatus({
				loading: false,
				message: "Error connecting to server. Please try again.",
				isError: true,
			});
		}
	};

	return (
		<div className="space-y-6">
			<div className="rounded-3xl bg-white/80 border border-slate-100 shadow-sm p-6">
				<div className="flex items-center justify-between">
					<div>
						<h1 className="text-2xl font-semibold text-slate-900">
							Manage Availability
						</h1>
						<p className="text-sm text-slate-500 mt-1">
							Create weekly slots and keep your schedule up to date.
						</p>
					</div>
					<div className="hidden md:flex items-center gap-2 text-xs text-slate-500">
						<Calendar size={16} />
						<span>Timezone: Local</span>
					</div>
				</div>
			</div>

			{/* Status messages */}
			{status.message && (
				<div
					className={`p-4 rounded-2xl border ${
						status.isError
							? "bg-red-50 text-red-700 border-red-100"
							: "bg-emerald-50 text-emerald-700 border-emerald-100"
					}`}
				>
					{status.message}
				</div>
			)}

			<div className="grid gap-6 lg:grid-cols-3">
				{/* Add new availability form */}
				<div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
					<h2 className="text-lg font-semibold mb-4 text-slate-900">
						Set Your Availability
					</h2>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
						<div>
							<label className="block text-sm font-medium text-slate-700 mb-1">
								Day of Week
							</label>
							<select
								value={newAvailability.dayOfWeek}
								onChange={handleDayChange}
								className="block w-full rounded-xl border-slate-200 shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
							>
								<option value="">Select a day</option>
								{DAYS_OF_WEEK.map((day, index) => (
									<option key={day} value={index}>
										{day}
									</option>
								))}
							</select>
						</div>

						<div className="flex items-center">
							<div className="flex items-center mr-6">
								<input
									type="checkbox"
									id="isRecurring"
									checked={newAvailability.isRecurring}
									onChange={handleRecurringChange}
									className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-slate-300 rounded"
								/>
								<label
									htmlFor="isRecurring"
									className="ml-2 text-sm font-medium text-slate-700"
								>
									Recurring weekly
								</label>
							</div>

							{!newAvailability.isRecurring && (
								<div className="flex-1">
									<label className="block text-sm font-medium text-slate-700 mb-1">
										Valid Until
									</label>
									<input
										type="date"
										value={newAvailability.validTo}
										onChange={handleValidToChange}
										className="block w-full rounded-xl border-slate-200 shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
										min={new Date().toISOString().split("T")[0]}
									/>
								</div>
							)}
						</div>
					</div>

					<div className="mb-4">
						<div className="flex justify-between items-center mb-2">
							<h3 className="text-md font-medium text-slate-700">Time Slots</h3>
							<button
								type="button"
								onClick={addSlotField}
								className="inline-flex items-center text-sm text-emerald-700 hover:text-emerald-900"
							>
								<Plus size={16} className="mr-1" />
								Add Another Slot
							</button>
						</div>

						{newAvailability.slots.map((slot, index) => (
							<div key={index} className="flex space-x-4 mb-2">
								<div className="flex-1">
									<label className="block text-sm font-medium text-slate-700 mb-1">
										{index === 0 ? (
											"Start Time"
										) : (
											<span className="opacity-0">Start Time</span>
										)}
									</label>
									<div className="relative">
										<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
											<Clock size={16} className="text-slate-400" />
										</div>
										<input
											type="time"
											value={slot.startTime}
											onChange={(e) =>
												handleSlotChange(index, "startTime", e.target.value)
											}
											className="pl-10 block w-full rounded-xl border-slate-200 shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
										/>
									</div>
								</div>

								<div className="flex-1">
									<label className="block text-sm font-medium text-slate-700 mb-1">
										{index === 0 ? (
											"End Time"
										) : (
											<span className="opacity-0">End Time</span>
										)}
									</label>
									<div className="relative">
										<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
											<Clock size={16} className="text-slate-400" />
										</div>
										<input
											type="time"
											value={slot.endTime}
											onChange={(e) =>
												handleSlotChange(index, "endTime", e.target.value)
											}
											className="pl-10 block w-full rounded-xl border-slate-200 shadow-sm focus:border-emerald-500 focus:ring-emerald-500"
										/>
									</div>
								</div>

								{newAvailability.slots.length > 1 && (
									<button
										type="button"
										onClick={() => removeSlotField(index)}
										className="text-rose-600 hover:text-rose-800 self-end pb-2"
									>
										<X size={20} />
									</button>
								)}
							</div>
						))}
					</div>

					<button
						type="button"
						onClick={saveAvailability}
						className={`mt-2 px-6 py-2 rounded-xl text-white ${
							status.loading
								? "bg-slate-400"
								: "bg-emerald-600 hover:bg-emerald-700"
						}`}
						disabled={status.loading}
					>
						{status.loading ? "Saving..." : "Save Availability"}
					</button>
				</div>

				{/* Display existing availability */}
				<div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
					<h3 className="text-md font-semibold text-slate-900 mb-4">
						Your Current Slots
					</h3>
					{existingAvailability.length === 0 ? (
						<p className="text-sm text-slate-500">
							No availability added yet.
						</p>
					) : (
						<div className="space-y-3">
							{existingAvailability.map((item) => (
								<div
									key={item._id}
									className="rounded-xl border border-slate-100 bg-slate-50 p-3"
								>
									<p className="text-sm font-semibold text-slate-800">
										{DAYS_OF_WEEK[item.dayOfWeek] || "Day"}
									</p>
									<p className="text-xs text-slate-500">
										{item.isRecurring ? "Recurring weekly" : `Valid till ${item.validTo || "-"}`}
									</p>
									<div className="mt-2 flex flex-wrap gap-2">
										{item.slots?.map((slot, idx) => (
											<span
												key={idx}
												className="rounded-full bg-white px-2.5 py-1 text-xs text-slate-700 border border-slate-200"
											>
												{slot.startTime} - {slot.endTime}
											</span>
										))}
									</div>
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default ManageSlots;
