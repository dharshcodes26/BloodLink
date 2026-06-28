import { useState } from "react"

function EmergencyPage() {

  const [bloodGroup, setBloodGroup] = useState("")

  const [matchedDonors, setMatchedDonors] = useState([])

  const donors = [

    {
      id: 1,
      name: "Fathima",
      blood: "O+",
      location: "Nagapattinam",
      phone: "9876543210",
    },

    {
      id: 2,
      name: "Rahul",
      blood: "A+",
      location: "Chennai",
      phone: "9876543211",
    },

    {
      id: 3,
      name: "Karthik",
      blood: "B+",
      location: "Trichy",
      phone: "9876543212",
    },

    {
      id: 4,
      name: "Sneha",
      blood: "AB+",
      location: "Madurai",
      phone: "9876543213",
    },

    {
      id: 5,
      name: "Arun",
      blood: "O-",
      location: "Salem",
      phone: "9876543214",
    },

  ]

  const handleSubmit = (e) => {

    e.preventDefault()

    const matches = donors.filter(

      donor => donor.blood === bloodGroup

    )

    setMatchedDonors(matches)
  }

  return (

    <div className="min-h-screen bg-red-50 flex flex-col items-center justify-center p-10">

      {/* TITLE */}
      <h1 className="text-5xl font-black text-red-700 mb-10 text-center">

        Emergency Blood Request

      </h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-2xl"
      >

        <div className="mb-8">

          <label className="block mb-3 font-bold text-xl">

            Select Blood Group

          </label>

          <select
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
            className="w-full p-5 rounded-2xl border text-lg outline-none"
          >

            <option value="">
              Select Blood Group
            </option>

            <option>O+</option>
            <option>O-</option>

            <option>A+</option>
            <option>A-</option>

            <option>B+</option>
            <option>B-</option>

            <option>AB+</option>
            <option>AB-</option>

          </select>

        </div>

        <button
          type="submit"
          className="w-full bg-red-700 hover:bg-red-800 text-white py-5 rounded-2xl font-black text-2xl shadow-lg transition-all"
        >

          🚨 Broadcast Emergency

        </button>

      </form>

      {/* MATCHED DONORS */}
      <div className="mt-16 w-full max-w-6xl">

        <h2 className="text-4xl font-black text-red-700 mb-8 text-center">

          Matched Donors

        </h2>

        {
          matchedDonors.length === 0 ? (

            <div className="bg-white p-10 rounded-3xl shadow-lg text-center">

              <h2 className="text-2xl font-bold text-gray-700">

                No Donors Matched Yet

              </h2>

              <p className="text-gray-500 mt-3">

                Submit emergency request to view donors.

              </p>

            </div>

          ) : (

            <div className="grid md:grid-cols-3 gap-8">

              {matchedDonors.map((donor) => (

                <div
                  key={donor.id}
                  className="bg-white shadow-2xl rounded-3xl p-8 hover:scale-105 transition-all"
                >

                  {/* TOP */}
                  <div className="flex justify-between items-center mb-6">

                    <h2 className="text-3xl font-black text-red-700">

                      {donor.name}

                    </h2>

                    <span className="bg-red-700 text-white px-4 py-2 rounded-full font-bold text-lg">

                      {donor.blood}

                    </span>

                  </div>

                  {/* DETAILS */}
                  <p className="mb-3 text-lg">

                    📍 {donor.location}

                  </p>

                  <p className="mb-6 text-lg">

                    📞 {donor.phone}

                  </p>

                  {/* WHATSAPP BUTTON */}
                  <a
                    href={`https://wa.me/91${donor.phone}?text=🚨%20Emergency%20Blood%20Request%20Needed`}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-center bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-black text-lg transition-all"
                  >

                    WhatsApp Donor

                  </a>

                </div>

              ))}

            </div>

          )
        }

      </div>

    </div>

  )
}

export default EmergencyPage