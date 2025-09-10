import React from "react";
import Base from "../core/Base";
// import { isAuthenticated, signout } from "../aut";
import { isAuthenticated } from "src/auth/helper";

const Profile = () => {
     const {
       user: { fname, lname, email },
     } = isAuthenticated();
   return (
     <div className="container my-4">
       <div className="card shadow-sm rounded-4 border-0">
         {/* Card Header */}
         <div className="card-header bg-primary text-white fw-bold fs-5 d-flex align-items-center justify-content-between">
           <span>Profile Details</span>
           <span className="badge bg-light text-primary">Personal Info</span>
         </div>

         {/* Card Body */}
         <ul className="list-group list-group-flush">
           {/* Name */}
           <li className="list-group-item d-flex justify-content-between align-items-center">
             <div>
               <span className="fw-semibold">👤 Name</span>
               <br />
               <span className="text-secondary">{fname + " " + lname}</span>
             </div>
             <button
               className="btn btn-sm btn-outline-primary"
               onMouseEnter={(e) => (
                 (e.currentTarget.style.backgroundColor = "#4a90e2"),
                 (e.currentTarget.style.color = "#fff")
               )}
               onMouseLeave={(e) => (
                 (e.currentTarget.style.backgroundColor = ""),
                 (e.currentTarget.style.color = "#0d6efd")
               )}
             >
               Edit
             </button>
           </li>

           {/* Email */}
           <li className="list-group-item d-flex justify-content-between align-items-center">
             <div>
               <span className="fw-semibold">📧 Email</span>
               <br />
               <small className="text-muted">{email}</small>
             </div>
             <button
               className="btn btn-sm btn-outline-primary"
               onMouseEnter={(e) => (
                 (e.currentTarget.style.backgroundColor = "#4a90e2"),
                 (e.currentTarget.style.color = "#fff")
               )}
               onMouseLeave={(e) => (
                 (e.currentTarget.style.backgroundColor = ""),
                 (e.currentTarget.style.color = "#0d6efd")
               )}
             >
               Edit
             </button>
           </li>

           {/* Phone (optional) */}
           <li className="list-group-item d-flex justify-content-between align-items-center">
             <div>
               <span className="fw-semibold">📱 Phone</span>
               <br />
               <small className="text-muted">+91 9876543210</small>
             </div>
             <button
               className="btn btn-sm btn-outline-primary"
               onMouseEnter={(e) => (
                 (e.currentTarget.style.backgroundColor = "#4a90e2"),
                 (e.currentTarget.style.color = "#fff")
               )}
               onMouseLeave={(e) => (
                 (e.currentTarget.style.backgroundColor = ""),
                 (e.currentTarget.style.color = "#0d6efd")
               )}
             >
               Edit
             </button>
           </li>

           {/* Location */}
           <li className="list-group-item d-flex justify-content-between align-items-center">
             <div>
               <span className="fw-semibold">🌍 Location</span>
               <br />
               <small className="text-muted">Lucknow, India</small>
             </div>
             <button
               className="btn btn-sm btn-outline-primary"
               onMouseEnter={(e) => (
                 (e.currentTarget.style.backgroundColor = "#4a90e2"),
                 (e.currentTarget.style.color = "#fff")
               )}
               onMouseLeave={(e) => (
                 (e.currentTarget.style.backgroundColor = ""),
                 (e.currentTarget.style.color = "#0d6efd")
               )}
             >
               Edit
             </button>
           </li>
         </ul>
       </div>
     </div>
   );
};
export default Profile;
