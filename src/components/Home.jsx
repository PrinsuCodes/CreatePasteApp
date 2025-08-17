import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const Home = () => {
  const [title, settitle] = useState("");
  const [value, setvalue] = useState("");

  const [searchParam, setsearchParam] = useSearchParams();
  const pasteId = searchParam.get("pasteId"); //key
  const allPastes = useSelector((state) => state.paste.pastes);

  const dispatch = useDispatch();

  useEffect(() => {
    if(pasteId){
        //finding the perticular paste
        const paste = allPastes.find((p)=> p._id === pasteId);

        settitle(paste.title);
        setvalue(paste.content)
    }
  }, [pasteId])
  

  function createPaste() {
    if (value && title) {
      //creating patse
      const paste = {
        title: title,
        content: value,
        _id: pasteId || Date.now().toString(36),
        createAt: new Date().toISOString(),
      };

      if (pasteId) {
        //update
        dispatch(updateToPastes(paste));
      } 
      else {
        //create
        dispatch(addToPastes(paste));
      }

      //after creating or updation
      settitle("");
      setvalue("");
      setsearchParam("");
    }
    else{
        toast("Please fill the required field")
    }
  }

  return (
    <div>
      <div className="flex flex-row gap-7 place-content-between">
        <input
          className="p-3 rounded-2xl mt-2 min-w-[66%] pl-4"
          type="text"
          placeholder="enter the title"
          value={title}
          onChange={(e) => settitle(e.target.value)}
        />

        <button onClick={createPaste} className="p-3 rounded-2xl mt-2">
          {pasteId ? "Update My paste" : "create My Paste"}
        </button>
      </div>

      <div className="mt-4">
        <textarea
          className="rounded-2xl mt-4 min-w-[500px] p-4"
          value={value}
          placeholder="enter content here"
          onChange={(e) => {
            setvalue(e.target.value);
          }}
          rows={20}
        />
      </div>
    </div>
  );
};

export default Home;
