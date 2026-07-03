import React from "react";
import parse from "html-react-parser";

function PPContent({ privacyPolicyContent }) {
  return (
    <>
      <div>
        {parse(
          privacyPolicyContent && privacyPolicyContent !== ""
            ? privacyPolicyContent
            : "<div> Hello World! </div>"
        )}
      </div>
    </>
  );
}

export default PPContent;
