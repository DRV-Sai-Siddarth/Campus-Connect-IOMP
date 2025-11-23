import { useState } from "react"

export default function Placements(){

    const [data,setData]=useState([]);

    return(
        <>
            <div className="grid lg:grid-cols-2 place-items-center m-auto my-8 gap-6 min-h-dvh">
                <div className="w-80 sm:w-10/12 h-auto border-2 border-slate-400 rounded-2xl shadow-xl sticky top-20 bg-slate-100">
                    <div className="flex gap-2 m-2">
                        <p className="font-bold">Company :</p>
                        <p>Oracle</p>
                    </div>
                    <div className="flex gap-2 m-2">
                        <p className="font-bold">Role :</p>
                        <p>SDE</p>
                    </div>
                    <div className="flex flex-col m-2">
                        <p className="font-bold">Hiring process :</p>
                        <p>Online Assessment, Technical Interview, HR Interview</p>
                    </div>
                    <div className="flex flex-col m-2">
                        <p className="font-bold">Experience :</p>
                        <p>It was good</p>
                    </div>
                </div>


                <div className="w-80 sm:w-10/12 h-auto border-2 border-slate-400 rounded-2xl shadow-xl sticky top-20 bg-slate-100">
                    <div className="flex gap-2 m-2">
                        <p className="font-bold">Company :</p>
                        <p>Oracle</p>
                    </div>
                    <div className="flex gap-2 m-2">
                        <p className="font-bold">Role :</p>
                        <p>SDE</p>
                    </div>
                    <div className="flex flex-col m-2">
                        <p className="font-bold">Hiring process :</p>
                        <p>Online Assessment, Technical Interview, HR Interview</p>
                    </div>
                    <div className="flex flex-col m-2">
                        <p className="font-bold">Experience :</p>
                        <p>It was good</p>
                    </div>
                </div>
            </div>
        </>
    )
}