import Rectangle4 from "./assets/Rectangle4.png";

export default function Signup(){
    return(

        <div className="flex">
            <div className="w-1/2 bg-center bg-cover bg-no-repeat" style={{backgroundImage: `url(${Rectangle4})`}}> 
            
            </div>

            <div className="w-1/2 h-screen flex flex-col bg-[#D9D9D9] p-5 px-20"> 

            <h1 className="flex justify-center text-3xl font-extrabold text-[#346bcf] p-5"> Create an account </h1>
            <form>
                <fieldset>
                    <div>
                        <label className="text-[#76797C]"> First name </label> 
                        <br/>
                        <input type="First name" name="First name" className="border-t-2 w-full p-2"/>
                
                    </div>

                    <div>

                        <label className="text-[#76797C]"> Last name </label>
                        <br/>
                        <input type="Last name" name="Last name" className="border-t-2 w-full p-2"/>

                    </div>

                    <div>

                        <label className="text-[#76797C]"> Email </label>
                        <br/>
                        <input type="Email" name="Email" className="border-t-2 w-full p-2"/>

                    </div>

                    <div>

                        <label className="text-[#76797C]"> Password </label>
                        <br/>
                        <input type="Password" name="Password" className="border-t-2 w-full p-2"/>

                    </div>

                    <div>

                        <label className="text-[#76797C]"> Confirm Your Password </label>
                        <br/>
                        <input type="Confirm Your Password" name="Confirm Your Password" className="border-t-2 w-full p-2"/>

                    </div>

                    <div classname="flex justify-center mt-8"> 
                        <button className="border border-solid bg-[#576F9D] text-3xl w-full text-extrabold text-white p-5 rounded-2xl"> Signup

                        </button>
                    </div>

                </fieldset>
            </form>
            
            </div>

        </div>






    )

}