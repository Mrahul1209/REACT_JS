import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import type { carType } from "../utils/global";

type propsType = {
  allCars: carType[];
  setAllCars: (value: React.SetStateAction<carType[]>) => void;
  editCar: carType | undefined;
  editIndex: number | null;
  setEditIndex: (value: React.SetStateAction<number | null>) => void;
};

export default function Form({
  allCars,
  setAllCars,
  editCar,
  editIndex,
  setEditIndex,
}: propsType) {
  const [make, setMake] = useState<string>("");
  const [model, setModel] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [color, setColor] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [fuelType, setFuelType] = useState<string>("");
  const [transmission, setTransmission] = useState<string>("");
  const [features, setFeatures] = useState<string[]>([]);
  const [location, setLocation] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const [error, setError] = useState<any>({});

  const allFeatures = ["Air Conditioning", "GPS", "Bluetooth", "Sunroof", "Leather Seats", "Alloy Wheels"];
  const allLocations = ["Ahemdabad", "Surat", "Bhavnagar", "", "Phoenix", "Philadelphia"];

  useEffect(() => {
    console.log("Use Effect : ", allCars);

    localStorage.setItem("cars", JSON.stringify(allCars));
  }, [allCars]);

  useEffect(() => {
    if (editCar) {
      setMake(editCar.make);
      setModel(editCar.model);
      setYear(editCar.year);
      setColor(editCar.color);
      setPrice(editCar.price);
      setFuelType(editCar.fuelType);
      setTransmission(editCar.transmission);
      setFeatures(editCar.features);
      setLocation(editCar.location);
      setDescription(editCar.description);
    }
  }, [editCar]);

  const getCarFeatures = (event: any) => {
    // console.log(event.target.value);

    const data = event.target.value; // GPS
    const isChecked = event.target.checked; // true / false

    // const myAllFeatures = [...features, data] // [Air Conditioning]

    // console.log("Array : ", myAllFeatures);

    // setFeatures(myAllFeatures);

    // setFeatures([...features, data]);
    if (isChecked) {
      setFeatures((abc) => [...abc, data]);
    } else {
      setFeatures((features) => features.filter((myFeature) => myFeature !== data));
    }
  };

  const validation = () => {
    let newError = {};

    if (!make) {
      newError.make = "make is required..";
    }

    if (!model) {
      newError.model = "model is required..";
    }

    if (!year) {
      newError.year = "year is required..";
    } else if (isNaN(Number(year)) || Number(year) < 1900 || Number(year) > new Date().getFullYear() + 1) {
      newError.year = "Invalid year..";
    }

    if (!color) {
      newError.color = "color is required..";
    }

    if (!price) {
      newError.price = "price is required..";
    } else if (isNaN(Number(price)) || Number(price) <= 0) {
      newError.price = "Invalid price..";
    }

    if (!fuelType) {
      newError.fuelType = "fuel type is required..";
    }

    if (!transmission) {
      newError.transmission = "transmission is required..";
    }

    if (features.length === 0) {
      newError.features = "at least one feature is required..";
    }

    if (!location) {
      newError.location = "location is required..";
    }

    if (!description) {
      newError.description = "description is required..";
    }

    setError(newError);

    console.log("Error Length : ", Object.keys(newError).length);

    return Object.keys(newError).length;
  };

  const carFormSubmit = (event: any) => {
    event.preventDefault(); // Event

    if (validation() !== 0) {
      // 0 !== 0
      return;
    }

    const carData: carType = {
      make,
      model,
      year,
      color,
      price,
      fuelType,
      transmission,
      features,
      location,
      description,
    };

    if (editIndex !== null) {
      // Edit Logic

      let updateCar = [...allCars];
      updateCar[editIndex] = carData;
      setAllCars(updateCar);

      setEditIndex(null);

      toast.success("Car updated successfully...");
    } else {
      // Insert Logic
      // setAllCars([...allCars, carData]);
      setAllCars((allCars) => [...allCars, carData]);

      toast.success("Car added successfully...");
    }

    setMake("");
    setModel("");
    setYear("");
    setColor("");
    setPrice("");
    setFuelType("");
    setTransmission("");
    setFeatures([]);
    setLocation("");
    setDescription("");
  };

  return (
    <>
      {/* Header Section */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-slate-600 mb-2">
          Cars Form
        </h1>
        <p className="text-gray-600 text-lg">
          Add new car information below
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-slate-500 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        {/* Form Header */}
        <div className="bg-gradient-to-r from-blue-600 to-slate-600 px-8 py-4">
          <h2 className="text-white text-xl font-semibold">
            Car Registration Form
          </h2>
          <p className="text-blue-100 text-sm mt-1">
            Please fill all the required fields
          </p>
        </div>

        {/* Form Body */}
        <form className="p-8 space-y-6" onSubmit={carFormSubmit}>
          {/* Grid Layout for Name Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Make */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Make <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="make"
                  value={make}
                  onChange={(event) => setMake(event.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border ${error.make ? "border-red-500" : "border-gray-300"}  focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 outline-none bg-gray-50 hover:bg-white`}
                  placeholder="Enter car make"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
              {error.make && (
                <span className="text-red-400">{error.make}</span>
              )}
            </div>

            {/* Model */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Model <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="model"
                  value={model}
                  onChange={(event) => setModel(event.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border ${error.model ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 outline-none bg-gray-50 hover:bg-white`}
                  placeholder="Enter car model"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                  </svg>
                </div>
              </div>
              {error.model && (
                <span className="text-red-400">{error.model}</span>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Year */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Year <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  id="year"
                  value={year}
                  onChange={(event) => setYear(event.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border ${error.year ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 outline-none bg-gray-50 hover:bg-white`}
                  placeholder="2020"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                </div>
              </div>
              {error.year && (
                <span className="text-red-400">{error.year}</span>
              )}
            </div>

            {/* Color */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Color <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="color"
                  value={color}
                  onChange={(event) => setColor(event.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border ${error.color ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 outline-none bg-gray-50 hover:bg-white`}
                  placeholder="Red"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"></path>
                  </svg>
                </div>
              </div>
              {error.color && (
                <span className="text-red-400">{error.color}</span>
              )}
            </div>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Price <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="number"
                id="price"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${error.price ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 outline-none bg-gray-50 hover:bg-white`}
                placeholder="50000"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400 font-semibold">$</span>
              </div>
            </div>
            {error.price && (
              <span className="text-red-400">{error.price}</span>
            )}
          </div>

          {/* Fuel Type Radio Buttons */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Fuel Type <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-wrap gap-6 pt-2">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="fuelType"
                  value="Petrol"
                  checked={fuelType === "Petrol" ? true : false}
                  onChange={(event) => setFuelType(event.target.value)}
                  className={`w-5 h-5 text-red-600 focus:ring-red-500 ${error.fuelType ? "border-red-500" : "border-gray-300"}`}
                />
                <span className="text-gray-700">Petrol</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="fuelType"
                  value="Diesel"
                  checked={fuelType === "Diesel" ? true : false}
                  onChange={(event) => setFuelType(event.target.value)}
                  className="w-5 h-5 text-red-600 focus:ring-red-500 border-gray-300"
                />
                <span className="text-gray-700">Diesel</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="fuelType"
                  value="Electric"
                  checked={fuelType === "Electric" ? true : false}
                  onChange={(event) => setFuelType(event.target.value)}
                  className="w-5 h-5 text-red-600 focus:ring-red-500 border-gray-300"
                />
                <span className="text-gray-700">Electric</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="fuelType"
                  value="Hybrid"
                  checked={fuelType === "Hybrid" ? true : false}
                  onChange={(event) => setFuelType(event.target.value)}
                  className="w-5 h-5 text-red-600 focus:ring-red-500 border-gray-300"
                />
                <span className="text-gray-700">Hybrid</span>
              </label>
            </div>
            {error.fuelType && (
              <span className="text-red-400">{error.fuelType}</span>
            )}
          </div>

          {/* Transmission Radio Buttons */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Transmission <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-wrap gap-6 pt-2">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="transmission"
                  value="Manual"
                  checked={transmission === "Manual" ? true : false}
                  onChange={(event) => setTransmission(event.target.value)}
                  className={`w-5 h-5 text-red-600 focus:ring-red-500 ${error.transmission ? "border-red-500" : "border-gray-300"}`}
                />
                <span className="text-gray-700">Manual</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="radio"
                  name="transmission"
                  value="Automatic"
                  checked={transmission === "Automatic" ? true : false}
                  onChange={(event) => setTransmission(event.target.value)}
                  className="w-5 h-5 text-red-600 focus:ring-red-500 border-gray-300"
                />
                <span className="text-gray-700">Automatic</span>
              </label>
            </div>
            {error.transmission && (
              <span className="text-red-400">{error.transmission}</span>
            )}
          </div>

          {/* Features Checkboxes */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Features
            </label>
            <div className="flex flex-wrap gap-6 pt-2">
              {allFeatures.map((myFeature, index) => {
                return (
                  <label
                    key={index}
                    className="flex items-center space-x-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      value={myFeature}
                      checked={features.includes(myFeature)}
                      onChange={getCarFeatures}
                      className="w-5 h-5 text-red-600 rounded focus:ring-red-500 border-gray-300"
                    />
                    <span className="text-gray-700">{myFeature}</span>
                  </label>
                );
              })}
            </div>
            {error.features && <span className="text-red-400">{error.features}</span>}
          </div>

          {/* Location Select */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Location <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                id="location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 outline-none bg-gray-50 hover:bg-white cursor-pointer appearance-none"
              >
                <option value="select">Select a location</option>
                {allLocations.map((myLocation, index) => {
                  return (
                    <option key={index} value={myLocation}>
                      {myLocation}
                    </option>
                  );
                })}
              </select>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </div>
            </div>
            {error.location && <span className="text-red-400">{error.location}</span>}
          </div>
          {/* Description Textarea */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Description
            </label>
            <div className="relative">
              <textarea
                id="description"
                rows={4}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 outline-none bg-gray-50 hover:bg-white resize-none"
                placeholder="Enter car description"
              ></textarea>
              <div className="absolute top-3 left-0 pl-3 flex items-start pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
              </div>
            </div>
            {error.description && (
              <span className="text-red-400">{error.description}</span>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className={`w-full bg-gradient-to-r ${editIndex !== null ? " from-yellow-600 to-amber-600  hover:from-yellow-700 hover:to-amber-700" : " from-blue-600 to-slate-600  hover:from-blue-700 hover:to-slate-700"}  text-white py-4 px-6 rounded-lg font-semibold text-lg focus:ring-4 focus:ring-blue-300 transition duration-300 transform hover:scale-[1.02] shadow-lg`}
            >
              {editIndex !== null ? "Update Car" : "Add Car"}
            </button>
          </div>

          {/* Required Fields Note */}
          <p className="text-xs text-gray-400 text-center mt-4">
            <span className="text-red-500">*</span> Required fields
          </p>
        </form>
      </div>
    </>
  );
}