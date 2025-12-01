import React from "react"
import {screen, render} from "@testing-library/react"

import {IframeCustomSandbox} from "./iframe-custom-sandbox";

describe("IframeCustomSandbox", () => {
    it("should render the component", () => {
        render(<IframeCustomSandbox contentLanguage="en_US" message="World"/>);

        expect(screen.getByText(/Hello World/)).toBeInTheDocument();
    })
})
