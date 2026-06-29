import { Routes, Route } from "react-router-dom";

// Main Imports 
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import UnitConverter from "../pages/UnitConverter/UnitConverter";
import Digital from "../pages/Digital/Digital";
import Finance from "../pages/Finance/Finance";
import Color from "../pages/Color/Color";
import Text from "../pages/Text/Text";
import Calculator from "../pages/Calculator/Calculator";

// Sub Routes

// Unit Imports
import Length from "../pages/Length/Length";
import Weight from "../pages/Weight/Weight";
import Temperature from "../pages/Temperature/Temperature";
import Area from "../pages/Area/Area";
import Volume from "../pages/Volume/Volume";
import Time from "../pages/Time/Time";
import Speed from "../pages/Speed/Speed";

// Digital Imports
import BitByte from "../pages/BitByte/BitByte";
import DataStorage from "../pages/DataStorage/DataStorage";
import InternetSpeed from "../pages/InternetSpeed/InternetSpeed";
import DataTransferTime from "../pages/DataTransferTime/DataTransferTime";
import DpiPpi from "../pages/DpiPpi/DpiPpi";

// Finance Imports
import CurrencyConverter from "../pages/CurrencyConverter/CurrencyConverter";
import DiscountCalculator from "../pages/DiscountCalculator/DiscountCalculator";
import ProfitLoss from "../pages/ProfitLoss/ProfitLoss";
import TipCalculator from "../pages/TipCalculator/TipCalculator";
import CompoundInterest from "../pages/CompoundInterest/CompoundInterest";
import SimpleInterest from "../pages/SimpleInterest/SimpleInterest";
import Percentage from "../pages/Percentage/Percentage";

// Color Imports
import HexRgb from "../pages/HexRgb/HexRgb";
import RgbHsl from "../pages/RgbHsl/RgbHsl";
import RgbCmyk from "../pages/RgbCmyk/RgbCmyk";
import ColorPicker from "../pages/ColorPicker/ColorPicker";

// Text Imports
import UpperLower from "../pages/UpperLower/UpperLower";
import Capitalize from "../pages/Capitalize/Capitalize";
import ReverseText from "../pages/ReverseText/ReverseText";
import RemoveSpaces from "../pages/RemoveSpaces/RemoveSpaces";
import WordCounter from "../pages/WordCounter/WordCounter";

// Calculator Imports
import GSTCalculator from "../pages/GSTCalculator/GSTCalculator";
import EMICalculator from "../pages/EMICalculator/EMICalculator";
import AverageCalculator from "../pages/AverageCalculator/AverageCalculator";
import GPACalculator from "../pages/GPACalculator/GPACalculator";
import LoanCalculator from "../pages/LoanCalculator/LoanCalculator";

function AppRoutes() {
    return (
        <Routes>
            {/* Main Dashboards / Roots */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/unit-converter" element={<UnitConverter />} />
            <Route path="/digital" element={<Digital />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/color" element={<Color />} />
            <Route path="/text" element={<Text />} />
            <Route path="/calculator" element={<Calculator />} />

            {/* Unit Converter Sub-Routes */}
            <Route path="/length" element={<Length />} />
            <Route path="/weight" element={<Weight />} />
            <Route path="/temperature" element={<Temperature />} />
            <Route path="/area" element={<Area />} />
            <Route path="/volume" element={<Volume />} />
            <Route path="/time" element={<Time />} />
            <Route path="/speed" element={<Speed />} />

            {/* Digital Sub-Routes */}
            <Route path="/bit-byte" element={<BitByte />} />
            <Route path="/data-storage" element={<DataStorage />} />
            <Route path="/internet-speed" element={<InternetSpeed />} />
            <Route path="/data-transfer-time" element={<DataTransferTime />} />
            <Route path="/dpi-ppi" element={<DpiPpi />} />

            {/* Finance Sub-Routes */}
            <Route path="/percentage" element={<Percentage />} />
            <Route path="/currency-converter" element={<CurrencyConverter />} />
            <Route path="/discount-calculator" element={<DiscountCalculator />} />
            <Route path="/profit-loss" element={<ProfitLoss />} />
            <Route path="/tip-calculator" element={<TipCalculator />} />
            <Route path="/compound-interest" element={<CompoundInterest />} />
            <Route path="/simple-interest" element={<SimpleInterest />} />

            {/* Color Sub-Routes */}
            <Route path="/hex-rgb" element={<HexRgb />} />
            <Route path="/rgb-hsl" element={<RgbHsl />} />
            <Route path="/rgb-cmyk" element={<RgbCmyk />} />
            <Route path="/color-picker" element={<ColorPicker />} />

            {/* Text Sub-Routes */}
            <Route path="/upper-lower" element={<UpperLower />} />
            <Route path="/capitalize" element={<Capitalize />} />
            <Route path="/reverse-text" element={<ReverseText />} />
            <Route path="/remove-spaces" element={<RemoveSpaces />} />
            <Route path="/word-counter" element={<WordCounter />} />

            {/* Calculator Sub-Routes */}
            <Route path="/gst-calculator" element={<GSTCalculator />} />
            <Route path="/emi-calculator" element={<EMICalculator />} />
            <Route path="/average-calculator" element={<AverageCalculator />} />
            <Route path="/gpa-calculator" element={<GPACalculator />} />
            <Route path="/loan-calculator" element={<LoanCalculator />} />
        </Routes>
    );
}

export default AppRoutes;