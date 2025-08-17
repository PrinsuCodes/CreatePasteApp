import React from "react";
import {useSelector } from "react-redux";
import { useParams } from "react-router-dom";


const VeiwPaste = () => {

    const {id} = useParams();
    const allPastes = useSelector((state) => state.paste?.pastes)

    const paste = allPastes.find((item) => item._id === id);

  return (
    <div>
      <div className="flex flex-row gap-7 place-content-between">
        <input
          className="p-3 rounded-2xl mt-2 min-w-[66%] pl-4"
          type="text"
          value={paste.title}
          disabled
        />
      </div>

      <div className="mt-4">
        <textarea
          className="rounded-2xl mt-4 min-w-[500px] p-4"
          value={paste.content}
          disabled
          rows={20}
        />
      </div>
    </div>
  )
}

export default VeiwPaste


