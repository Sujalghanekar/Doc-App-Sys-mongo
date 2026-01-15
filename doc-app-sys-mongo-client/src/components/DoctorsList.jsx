import { useEffect, useState } from "react";
import { getDoctorList } from "../api/userAPI";
import { toast } from "react-toastify";

const DoctorsList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDoctors = async () => {
    try {
      const res = await getDoctorList();

      if (res.data.success) {
        setDoctors(res.data.doctors);
      } else {
        toast.error(res.data.msg || "Failed to load doctors");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while fetching doctors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  if (loading) return <p>Loading doctors...</p>;

  return (
    <div>
      <h2>Doctors List</h2>

      {doctors.length === 0 ? (
        <p>No doctors found</p>
      ) : (
        doctors.map((doc) => (
          <div
            key={doc._id}
            style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}
          >
            <p><b>Name:</b> {doc.name}</p>
            <p><b>Email:</b> {doc.email}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default DoctorsList;
