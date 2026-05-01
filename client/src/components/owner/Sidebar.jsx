import React, { useEffect, useState } from "react";
import { assets, ownerMenuLinks } from "../../assets/assets";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const defaultAvatar =
  "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=808w=300";

const SideBar = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [avatar, setAvatar] = useState(user?.image || defaultAvatar);
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!selectedImage) {
      setPreview(null);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedImage);
    setPreview(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [selectedImage]);

  const updateImage = () => {
    if (!selectedImage) return;

    const newAvatar = URL.createObjectURL(selectedImage);
    setAvatar(newAvatar);
    // user.image = newAvatar; // Commented out - should update via API
    setSelectedImage(null);
  };

  return (
    <div className="relative min-h-screen md: flex flex-col items-center pt-8 max-w-13 md:max-w-60 w-full border-r border-borderColor text-sm">
      <div className="group relative">
        <label htmlFor="image">
          <img
            src={preview || avatar}
            alt="Profile"
            className="h-9 md:h-14 w-9 md:w-14 rounded-full  mx-auto"
          />
          <input
            type="file"
            name=""
            id="image"
            accept="image/*"
            hidden
            onChange={(e) => setSelectedImage(e.target.files[0])}
          />

          <div className="absolute hidden top-0 right-0 left-0 bottom-0 bg-black/10 rounded-full group-hover:flex items-center justify-center cursor-pointer">
            <img src={assets.edit_icon} alt="" />
          </div>
        </label>
      </div>
      {selectedImage && (
        <button
          className="absolute top-0 right-0 flex p-2 gap-1 bg-primary/10 text-primary cursor-pointer"
          onClick={updateImage}
        >
          Save
          <img src={assets.check_icon} width={13} alt="" />
        </button>
      )}
      <p className="mt-2 text-base max-md:hidden ">{user?.name}</p>

      <div className="w-full">
        {ownerMenuLinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            className={`relative flex items-center gap-2 w-full py-3 pl-4 first:mt-6 ${link.path === location.pathname ? "bg-primary/10 text-primary" : "text-gray-600"}`}
          >
            <img
              src={
                link.path === location.pathname ? link.coloredIcon : link.icon
              }
              alt=""
            />
            <span className="max-md:hidden">{link.name}</span>
            <div
              className={`${link.path === location.pathname && "bg-primary"} w-1.5 h-8 rounded-l right-0 absolute`}
            ></div>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default SideBar;
