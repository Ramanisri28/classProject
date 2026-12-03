
import React, { useEffect, useState } from "react";
import API from "../api";

function Profile() {

    const [user, setUser] = useState();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getProfile = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/users/getuserbyId", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setUser(response.data.data);

            } catch(error) {
                console.log(error);
            }
        };

        getProfile();
    }, []);

    if(loading) {
        return <p>Loading profile...</p>;
    }

    if(!user) {
        return <p>Unable to fetch profile details.</p>;
    }

    return (
        <div>
            <h2>User Profile</h2>

            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Age: {user.age}</p>
        </div>
    );
}

export default Profile;
