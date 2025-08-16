import UserButton from "./ButtonMaker";
import ImageHolder from "./ImageHolder";
import Textfield from "./TextField";

import { postApi } from "./Endpoints";
import apiToken from "./Token";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

function EditPos({
  modal,
  closeModal,
  values,

  formEdit,
  modalCloser,
  setLoading,
  closeEdge,
}) {
  const [userDate, setUserData] = useState({
    terminalId: "",
    serialNumber: "",
    osTerminalType: "",
  });

  useEffect(() => {}, []);
  if (modal.posModalAdd) {
    return (
      <section
        className={`w-[350px] lg:rounded-[48px] lg:w-[654px] py-[20px] px-[20px] flex flex-col items-center min-h-[500px] bg-white rounded-[15px]`}
      >
        <section className="flex w-[90%] lg:w-[80%] lg:mr-[40px] lg:self-end justify-between">
          <p className="font-pushpennyBold font-700 text-[28px] leading-[36.46px]">
            {values.values.action} POS Terminal Inventory
          </p>
          <button
            onClick={(e) => {
              modalCloser(false, "posModalAdd");
            }}
            className="w-[40px] h-[40px] relative cursor-pointer"
          >
            <ImageHolder id="closer" src="/icons/close-modal.svg" />
          </button>
        </section>
        <p className="font-pushpennyBook font-[700] text-[12px] text-[#6E7883] md:text-[18px] leading-[26px]">
          Note that all changes are effected immediately
        </p>
        <form className="flex flex-col justify-between w-full mt-[10px] min-h-[333px]">
          <section className="flex  flex-col mt-[20px] lg:flex-row lg:justify-between gap-[20px] lg:gap-0 relative self-center items-center w-[95%]">
            <div className="flex items-center justify-center w-full h-[62px] relative rounded-[28.5px]">
              <Textfield
                type="text"
                title="Terminal ID"
                name="terminalId"
                formEdit={formEdit}
                value={values.values.terminalId || ""}
                bg="bg-[#FBF4EB]"
              />
            </div>
          </section>
          <section className="flex  flex-col mt-[20px] lg:flex-row lg:justify-between gap-[20px] lg:gap-0 relative self-center items-center w-[95%]">
            <div className="flex items-center justify-center w-full h-[62px] relative rounded-[28.5px]">
              <Textfield
                charType="text"
                type="text"
                title="Serial Number"
                name="serialNumber"
                formEdit={formEdit}
                value={values.values.serialNumber || ""}
                bg="bg-[#FBF4EB]"
              />
            </div>
          </section>
          <section className="flex  flex-col mt-[20px] lg:flex-row lg:justify-between gap-[20px] lg:gap-0 relative self-center items-center w-[95%]">
            <div className="flex items-center justify-center w-full h-[62px] relative rounded-[28.5px]">
              <Textfield
                type="select"
                selectOptions={posOptions}
                title="POS Terminal Type"
                name="posTerminalType"
                formEdit={formEdit}
                value={values.values.posTerminalType || ""}
                bg="bg-[#FBF4EB]"
              />
            </div>
          </section>

          <section className="flex justify-between mt-[15px] w-[90%] self-center relative w-full">
            <div className="w-[126px] h-[47px] lg:w-[186px] lg:h-[57px]">
              <UserButton
                text="Cancel"
                textColor="text-black"
                onClick={(e) => {
                  modalCloser(false, "posModalAdd");
                }}
              />
            </div>
            <div className="w-[186px] h-[47px] lg:w-[186px] lg:h-[57px]">
              <UserButton
                onClick={(e) => {
                  postApi(
                    e,
                    `https://admapis-staging.payrail.co/v1/device/pos/create`,
                    {
                      serialNumber: values.values.serialNumber,
                      terminalId: values.values.terminalId,
                      type:
                        values.values.posTerminalType || "GA Linux Terminal",
                      // "agentDetails": "string",
                      // "agentEmail": "string",
                      // "agentId": 0,
                      // "agentPhone": "string",
                      // "deviceId": "string",
                      // "deviceOs": "string",
                      // "id": 0,
                      // "name": "string",
                      // "pushNotificationId": "string",
                      // "status": "ACTIVE"
                    },
                    localStorage.getItem("token"),
                    modalCloser,
                    setLoading,
                    "posModalAdd"
                  );
                }}
                text={values.values.action}
                type="gradient"
              />
            </div>
          </section>
        </form>
      </section>
    );
  }
}

export default EditPos;
