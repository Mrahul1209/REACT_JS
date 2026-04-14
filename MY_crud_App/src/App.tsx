import { toast, ToastContainer } from "react-toastify";
import Form from "./components/Form";
import Table from "./components/Table";
import { useState, useEffect } from "react";
import type { carType } from "./utils/global";

export default function App() {
  const [allCars, setAllCars] = useState<carType[]>(
    JSON.parse(localStorage.getItem("cars") || "[]"),
  );

  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editCar, setEditCar] = useState<carType>();

  useEffect(() => {
    console.log("Use Effect : ", allCars);

    localStorage.setItem("cars", JSON.stringify(allCars));
  }, []);

  const deleteCar = (index: number) => {

    setAllCars((allCar) => allCar.filter((_, i) => i !== index));

    toast.success("Car deleted successfully..");
  };

  const updateCar = (index: number) => {
    setEditIndex(index);
    console.log("Edit Car : ", allCars[index]);
    setEditCar(allCars[index]);
  };

  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Form
            allCars={allCars}
            setAllCars={setAllCars}
            editCar={editCar}
            editIndex={editIndex}
            setEditIndex={setEditIndex}
          />

          <Table
            allCars={allCars}
            deleteCar={deleteCar}
            updateCar={updateCar}
          />
        </div>
        <ToastContainer />
      </div>
    </>
  );
}