import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

function createData(processing_fees, rate) {
  return { processing_fees, rate };
}

const rows = [
  createData("Card Transaction Volume Fee", "3.00%"),
  createData("ACH Transaction Volume Fee", "0.50% up to $5 per Transaction"),
  createData("Card and ACH Per Item Transaction Fee", "0%"),
  createData("Card and ACH Refund Per Item Fee", "$15.00"),
  createData("Charge-back, ACH Return, and Dispute Fee", "$25.00"),
  createData("Account Updater (Per Card Updated)", "$1.00"),
];

function PPAContent() {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [merchantName, setMerchantName] = useState("");

  useEffect(() => {
    // Function to get the base64 parameter
    const getBase64Param = () => {
      const queryString = router.asPath.split("?")[1];
      if (queryString) {
        return queryString;
      }
      return null;
    };

    // Function to decode and display the base64 parameter
    const displayBase64Param = () => {
      const base64String = getBase64Param();

      if (base64String) {
        try {
          const decodedValue = atob(base64String);
          const convertedValue = JSON.parse(decodedValue);
          setDate(convertedValue[0].date);
          setMerchantName(convertedValue[0].name);
          console.log(convertedValue);
        } catch (e) {
          console.log("Error decoding base64 string:", e);
        }
      } else {
        console.log("No String Found");
        const dateToday = new Date();
        const options = { year: "numeric", month: "long", day: "numeric" };
        const formattedDate = dateToday.toLocaleDateString("en-US", options);
        setDate(formattedDate);
        console.log(formattedDate);
      }
    };

    // Call the function to display the base64 parameter
    displayBase64Param();
  }, [router]);
  return (
    <>
      <div className="w-full flex justify-center items-center lg:gap-12 gap-6 flex-col lg:p-12 lg:pt-0 p-6">
        {/* Intro Section */}

        <div className="w-full flex justify-center items-center flex-col gap-3">
          <div className="tac-intro-heading w-full text-center md:text-start">
            Payment Processing Agreement
          </div>
          <div className="tac-intro-sub-heading w-full text-center md:text-start">
            This Payment Processing Agreement ("Agreement") is entered into by
            and between Harvv Inc. ("Platform"), and{" "}
            {merchantName ? merchantName : "[Merchant's Name]"} ("Merchant").
          </div>
        </div>

        {/* Content Section */}

        <div className="w-full flex justify-center items-center flex-col gap-6 lg:gap-10">
          <div className="w-full flex justify-start items-start flex-col gap-3">
            <div className="w-full text-start tac-heading">
              1. Processing Services
            </div>
            <div className="w-full text-start tac-sub-heading">
              In addition to its core services offering, Harvv offers embedded
              payments processing services, which includes credit card, debit
              card, ACH, and other payment processing services, as may be
              offered from time-to-time (collectively the "Processing
              Services").
            </div>
          </div>
          <div className="w-full flex justify-start items-start flex-col gap-3">
            <div className="w-full text-start tac-heading">
              2. Fees and Taxes
            </div>
            <div className="w-full text-start tac-sub-heading">
              Related to the Processing Services, Harvv will charge Merchant
              according to the fees listed below ("Processing Fees"). All
              Processing Fees payable under this Agreement are exclusive of
              taxes.
            </div>
            <TableContainer
              component={Paper}
              sx={{
                boxShadow: "none",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                paddingTop: "16px",
                paddingLeft: "16px",
                paddingRight: "16px",
              }}
            >
              <Table sx={{ minWidth: 650 }}>
                <TableHead
                  sx={{
                    backgroundColor: "#f5f5f5",
                    "& th": {
                      fontWeight: "bold",
                      padding: "12px",
                    },
                  }}
                >
                  <TableRow>
                    <TableCell>Processing Fees</TableCell>
                    <TableCell align="left">Rate/Fee</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row) => (
                    <TableRow
                      key={row.processing_fees}
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                        "& td": {
                          padding: "12px",
                        },
                      }}
                    >
                      <TableCell component="th" scope="row">
                        {row.processing_fees}
                      </TableCell>
                      <TableCell align="left">{row.rate}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <div className="w-full text-start tac-sub-heading">
              If the Merchant has an alternative pricing agreement with Harvv,
              please refer to this agreement for official pricing.
            </div>
            <div className="w-full text-start tac-sub-heading">
              <span className="font-bold">Fair Use Policy:</span> Harvv may
              increase the Card Transaction Volume Fee or Transaction Per Item
              Fee if Merchant's (a) American Express credit card payment dollar
              volume exceeds twenty percent (20%); (b) corporate credit card
              payment volume exceeds ten percent (10%) of total monthly credit
              card payments; or (c) credit card payments for transaction amounts
              greater than one thousand dollars ($1,000.00) exceeds three
              percent (3%) of total monthly credit card payments. Such increases
              shall become effective only after Harvv has provided Merchant
              written notice setting forth the changes.
            </div>
          </div>
          <div className="w-full flex justify-start items-start flex-col gap-3">
            <div className="w-full text-start tac-heading">
              3. Processing Terms and Conditions
            </div>
            <div className="w-full text-start tac-sub-heading">
              By using the Processing Services, Merchant agrees to the
              Processing Terms and Conditions available at{" "}
              <span>
                <a
                  className="tac-link"
                  target="_blank"
                  href="https://legal.rainforestpay.com/processingterms"
                >
                  https://legal.rainforestpay.com/processingterms
                </a>
              </span>
              , which may be amended at any time on notice.
            </div>
          </div>
          <div className="w-full flex justify-start items-start flex-col gap-3">
            <div className="w-full text-start tac-heading">4. Term</div>
            <div className="w-full text-start tac-sub-heading">
              The term of this Payment Processing Agreement begins on the
              Effective Date and continues until terminated by either party.
            </div>
          </div>
          <div className="w-full flex justify-start items-start flex-col gap-3">
            <div className="w-full text-start tac-heading">
              5. Acceptance of Terms
            </div>
            <div className="w-full text-start tac-sub-heading">
              By proceeding with the onboarding process and selecting the
              checkbox to indicate agreement, Merchant agrees to the terms of
              this Payment Processing Agreement. The checkbox for agreement and
              the link to this Agreement will be provided through the onboarding
              component.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PPAContent;
