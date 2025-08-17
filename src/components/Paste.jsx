import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const Paste = () => {

    //list of pastes
    const pastes = useSelector((state) => state.paste.pastes);

    const[searchTerm,setSearchTerm] = useState('');
    const dispatch = useDispatch();

    //filtering the data based on title
    const filterData = pastes.filter(
        (paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    function hanleDelete(pasteId){
        dispatch(removeFromPastes(pasteId));
    }

  return (
    <div>
        <input 
            className='p-2 rounded-2xl min-w-[600px] mt-5'
            type="search" 
            value={searchTerm}
            placeholder='search here'
            onChange={(e)=>setSearchTerm(e.target.value)}
        />

        <div className='flex flex-col gap-5 mt-5'>
            {filterData.length > 0 && 
                filterData.map((paste) => {
                    return (
                        <div className='border' key={paste?._id}>
                            <div>
                                {paste.title}
                            </div>
                            <div>
                                {paste.content}
                            </div>
                            <div className='flex flex-row place-content-evenly'>
                                <button>
                                    <Link to={`/?pasteId=${paste?._id}`}>Edit</Link>
                                </button>
                                <button >
                                    <Link to={`/pastes/${paste?._id}`}>View</Link>
                                </button>
                                <button onClick={() => hanleDelete(paste?._id)}>
                                    Delete
                                </button>
                                <button onClick={()=>{
                                    navigator.clipboard.writeText(paste?.content);
                                    toast.success("copied to clipboard")
                                }}>
                                    Copy
                                </button>
                                <button>
                                    Share
                                </button>
                            </div>
                            <div>
                                {paste.createAt}
                            </div>
                        </div>
                    )
                })
            }
        </div>
    </div>
  )
}

export default Paste


