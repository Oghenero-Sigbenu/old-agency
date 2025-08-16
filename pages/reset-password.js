
import Head from 'next/head'
import ImageHolder from '../components/ImageHolder'
import logoIcon from '../public/icons/logo-icon-gradient.svg'
import payrailIcon from '../public/icons/payrail-logo-black.svg'
import { useRef, useState, useEffect } from 'react'
import splash from '../public/icons/splash.svg'
import { useRouter } from 'next/router'
import Cookies from 'js-cookie'
import OtpInput from 'react-otp-input'
import { testEnv } from '../components/Endpoints'
import Textfield from '../components/TextField'
import axios from 'axios'
import { useCountdownTimer } from '../lib/hooks'

export default function ResetPassword({ showPassword, login, token, setPasswordDisplay, changeForm, loginDetails, setLoginDetails, newPasswordDisplay, setNewPasswordDisplay, newLoginDetails, setNewLoginDetails, createCaution, changer, createPassword, isClicked, changePasswordError, passwordChangeError }) {
  const router = useRouter()
  const [otp, setOtp] = useState('')
  const [otpSubmit, setOtpSubmit] = useState(false)
  const [mailConfirmed, setMailConfirmed] = useState(false)
  const [mail, setMail] = useState("")
  const [notify, setNotify] = useState(false)
  const mailRef = useRef(null)
  const [isLoading, setIsLoading] = useState(false)
  const [command, setCommand] = useState(false)
  const timerDisplay = useCountdownTimer(command, setCommand)

  useEffect(() => {
    mailRef.current = mail
  }, [mail]);

  async function validateOtp(type, mailR) {
    setOtpSubmit(true)
    setIsLoading(true)
    // router.push("/login")
    if (type == "send") {
      try {
        const getOtp = await axios.patch(`${testEnv}v1/auth/begin_reset_password`, {
          email: mailR ? mailR : mail
        })

        if (getOtp.status === 200) {
          setNotify("")
          setIsLoading(false)
          setMailConfirmed(true)
          setCommand("start")
          console.log("otp retrieve successful:", getOtp.data)
        }
      } catch (error) {
        console.error("otp error:", error)
        setIsLoading(false)
        setOtpSubmit(false)
        setNotify("Something went wrong. Please check the email entered and try again")
      } finally {
        setOtpSubmit(false)
        setIsLoading(false)
      }
    } else {
      try {
        // debugger
        const verifyOtp = await axios.patch(`${testEnv}v1/auth/verify_otp?code=${otp}`, {
          otpCode: otp
        })

        if (verifyOtp.status === 200) {
          console.log("otp successful:", verifyOtp.data)
          router.push("")
        }
      } catch (error) {
        setIsLoading(false)
        setOtpSubmit(false)
        setNotify("Something went wrong. Please check the otp entered and try again")
        console.error("otp error:", error)
      } finally {
        setOtpSubmit(false)
        setIsLoading(false)
      }
    }

  }

  useEffect(() => {
    if (createCaution) {
      let timer = setTimeout(() => {
        changer()
      }, 2000)
      return () => clearTimeout(timer);
    }

  }, [createCaution])

  useEffect(() => {
    if (passwordChangeError) {
      let timer = setTimeout(() => {
        changePasswordError()
      }, 2000)
      return () => clearTimeout(timer);
    }

  }, [passwordChangeError])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        const activeElement = document.activeElement;
        if (activeElement && activeElement.tagName === 'INPUT' && activeElement.name == "email") {
          validateOtp("send", mailRef.current)
          // debugger
          // console.log("mail: ", mailRef.current)
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    };
  }, []);





  return (
    <div className="w-full lg:w-[529px] h-full flex flex-col items-center p-[20px] h-full">
      <div className='flex flex-col py-[5px] '>
        <section className='flex m-auto w-fit min-h-logo-height py-1 px-1 items-center'>
          <div className=' relative w-[44px] h-[53px]'>
            <ImageHolder src="/icons/logo-icon-gradient.svg" />
          </div>
          <div className=' relative ml-[10px] w-[109px] h-[37px]'>
            <ImageHolder src="/icons/payrail-logo-black.svg" />
          </div>
        </section>
        <div id='container' className='mt-[80.04px] flex flex-col w-[529px] min-h-[555px] border border-border-gray rounded-[48px] m-auto'>
          <section className='flex justify-center h-[61px] w-[307px] items-center box-border self-center mt-[50px] rounded-[30.5px] bg-[#f9f9f9]'>
            <section className='w-[159px] h-[49px] rounded-[24.5px] flex items-center text-[los] justify-center bg-[#EA6212] text-[#ffffff] from-[#EF6B25] to-[#F6BC18] '>
              Reset Password
            </section>
          </section>
          <section className='flex mt-[25px] flex-col'>
            <section className='font-pushpennyMedium text-[30px] text-center'>
              {mailConfirmed ? "Enter Reset Code" : "Enter Your email address"}
            </section>



            <section className={`text-center mt-[30px] font-pushpennyBook text-[12px] leading-[15.62px] font-[400] w-full h-[20px] self-center`}>
              {notify}
            </section>
            <section className={`${mailConfirmed ? "text-center mt-[30px] font-pushpennyBook text-[12px] leading-[15.62px] font-[400] w-3/5 self-center" : "hidden"}`}>
              Please check your email for a 6 digit code
            </section>


            <div className={`${mailConfirmed ? "hidden" : timerDisplay ? "hidden" : "flex items-center relative h-full group borde justify-center w-full  rounded-[inherit]"}`}>
              <input type="text" name="email" onChange={(e) => { setMail(e.target.value) }} value={mail} className={`outline-none pl-[25px] font-interegular border border-[#7777] h-[40px] text-[14px] font-[400] rounded-[50px] w-[65%] rounded-[inherit]`} placeholder='Email adress' />
            </div>
            <div className={`borde ${mailConfirmed ? "flex" : timerDisplay ? "flex" : "hidden"} justify-center`}>
              <OtpInput
                value={otp}
                onChange={setOtp}
                numInputs={6}
                renderSeparator={<span>-</span>}
                renderInput={(props) => <input {...props} className="h-[70px] border rounded-[10px] border-[#777777] text-[50px]" />}
              />
            </div>
          </section>
          <section className='mt-[44px] px-5 flex items-center justify-between borde'>
            <div className={`flex`}>
              <div className={`borde w-[50px]`}>
                {timerDisplay ? timerDisplay : ""}
              </div>
              <button disabled={!!timerDisplay} className='ml-[10px]'>
                {timerDisplay ? "":"Resend OTP"}
              </button>
            </div>

            <button disabled={otp == "" || otp.length < 6} onClick={() => {
              createPassword(newLoginDetails, changer, setLoginDetails)
            }} className={`bg-[#EA6212] active:bg-[gray] w-[217px] h-[46px] font-[400] ${isClicked ? "text-[gray]" : "text-[#ffffff]"} rounded-[23px] ${mailConfirmed ? "" : timerDisplay ? "" : "hidden"}`}>
              Verify OTP
            </button>


            <button
              disabled={mail == "" || isLoading || timerDisplay} onClick={() => {
                validateOtp("send")
              }}
              className={`bg-[#EA6212] active:bg-gray w-[217px] h-[46px] font-[400] text-[#ffffff] rounded-[23px] flex items-center justify-center ${mailConfirmed ? "hidden" : timerDisplay ? "hidden" : ""}`}
            >
              <svg
                className={`${isLoading ? "animate-spin" : "hidden"} h-5 w-5 mr-3 text-white`}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8z"
                ></path>
              </svg>
              Request OTP
            </button>


          </section>
        </div>
      </div>
    </div>
  )
}


//${testEnv}v1/auth/verify_otp?code=otp
//${testEnv}v1/auth/begin_reset_password
// {}
// {otpCode:otp}