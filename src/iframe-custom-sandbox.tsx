/*!
 * Copyright 2024, Staffbase GmbH and contributors.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import React, { ReactElement } from "react";
import { BlockAttributes } from "widget-sdk";
import Container from "@mui/material/Container";

/**
 * React Component
 */
export interface IframeCustomSandboxProps extends BlockAttributes {
  sandboxparams?: string;
  iframesrc: string;
}

export const IframeCustomSandbox = ({
  sandboxparams,
  iframesrc,
}: IframeCustomSandboxProps): ReactElement => {
  if (!iframesrc) {
    return (
      <p>
        The iframe src attribute is needed. The sandbox parameters are optional.
      </p>
    );
  }

  const iframeAttributes = sandboxparams ? { sandbox: sandboxparams } : {};

  return (
    <Container>
      <iframe
        id="customSandboxIframe"
        src={iframesrc}
        {...iframeAttributes}
        style={{ width: "100%", height: "80vh", overflow: "hidden" }}
      ></iframe>
    </Container>
  );
};
