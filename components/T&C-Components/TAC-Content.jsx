import React from "react";
import parse from "html-react-parser";

function TACContent({ termsAndConditions }) {
  return (
    <div>
      {parse(
        termsAndConditions && termsAndConditions !== ""
          ? termsAndConditions
          : "<div> Hello World! </div>"
      )}
    </div>
  );
}

export default TACContent;
