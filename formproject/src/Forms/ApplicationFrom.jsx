import {useForm} from 'react-hook-form'

function ApplicationForm(){
    const {register, handleSubmit, formState:{errors}} = useForm();

    function click(data){
        console.log("done");
        console.log(data); 
    }
    
    return(
        <>
        <div className='applidiv'>
            <form onSubmit={handleSubmit(click)}>
                    <label>Enter FirstName:</label>
                    <input type="text" placeholder="Enter Your firstname" {...register("firstname",{required:"*This field is mandatory",maxLength:{value:10, message:"*The length should be not exceed"}})}/>
                    <p>{errors.firstname?.message}</p>
                    <br></br>
                    <br></br>

                    <label>Enter LastName:</label>
                    <input type="text" placeholder="Enter Your lastname" {...register("lastname",{required:"*This field is mandatory",maxLength:{value:10, message:"*The length should be not exceed"}})}/>
                    <p>{errors.lastname?.message}</p>
                    <br></br>
                    <br></br>

                    <label>Enter Email:</label>
                    <input type="email" placeholder="Enter Your email" {...register("email", {required:"*This field is mandatory"})}/>
                    <p>{errors.email?.message}</p>
                    <br></br>
                    <br></br>

                    <label>Enter Password:</label>
                    <input type="password" placeholder="Enter Your password" {...register("password",{required:"*This field is mandatory",maxLength:{value:15, message:"*The password should be max < 15"}, minLength:{value:6,message:"The password should be minimum > 6"}})}/>
                    <p>{errors.password?.message}</p>
                    <br></br>
                    <br></br>

                    <label>Enter your phno:(optional)</label>
                    <input type="mobile" placeholder="Enter your mobile number" id="pn" {...register("phno",{required:"*This field is mandatory",maxLength:{value:10, message:"*Enter 10 digit numbers"}})}/>
                    <p>{errors.phno?.message}</p>
                    <br></br>
                    <br></br>

                    <label>Enter your address:</label>
                    <input type="text" placeholder="Enter your address" id="ad" {...register("addr", {required:"*This field is mandatory"})}/>
                    <p>{errors.addr?.message}</p>
                    <br></br>
                    <br></br>
                    <button>submit</button>
            </form>
        </div>
        </>

    )
}

export default ApplicationForm;