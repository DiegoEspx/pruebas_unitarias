import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";

// Views
import HomePage from "../views/HomePage";
import ThreeDemoView from "../views/ThreeDemoView";
import LayoutsView from "../views/LayoutsView";
import SpeechDemoView from "../views/SpeechDemoView";
import GeometryExplorer from "../views/GeometryExplorer";
import SettingsView from "../views/SettingsView";
import MultiplicationTable from "../components/MultiplicationTable";
import UnitConverter from "../components/UnitConverter";
import PasswordValidator from "../components/PasswordValidator";
import ClickCounter from "../components/ClickCounter";
import TodoList from "../components/TodoList";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="three" element={<ThreeDemoView />} />
        <Route path="layouts" element={<LayoutsView />} />
        <Route path="tts" element={<SpeechDemoView />} />
        <Route path="three_2" element={<GeometryExplorer />} />
        <Route path="settings" element={<SettingsView />} />
        <Route path="multiplicar" element={<MultiplicationTable />} />
        <Route path="unidades" element={<UnitConverter/>} />
        <Route path="contra" element={<PasswordValidator/>} />
        <Route path="click" element={<ClickCounter/>} />
        <Route path="lista" element={<TodoList/>} />
      </Route>
    </Routes>
  );
}
