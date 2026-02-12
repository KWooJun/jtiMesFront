"use client";

import MetalBearingWrapper from "./metalBearingWrapper";
import Bearing from "./bearing";
import EndPlay from "./endPlay";
import Inspection from "./inspection";

export default function MetalBearing() {
    return (
        <MetalBearingWrapper>
            <div className="space-y-6">
                <Bearing />
                <EndPlay />
                <Inspection />
            </div>
        </MetalBearingWrapper>
    );
}