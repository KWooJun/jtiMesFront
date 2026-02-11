"use client";

import MyTab, { TabList, TabPanel, TabPanels } from "@/components/ui/tab/myTab";
import Electric from "./tabs/electric/electric";
import Temp from "./tabs/temp/temp";
import Machine from "./tabs/machine/machine";
import Etc from "./tabs/etc/etc";
import { useInspectionPage } from "../inspectionPageContext";

export default function Tab() {
  const { activeTab, setActiveTab } = useInspectionPage();

  return (
      <MyTab
          defaultTab={activeTab}
          onChange={(index: number) => setActiveTab(index)}
      >
        <div className="flex items-center justify-between">
          <TabList>
            <TabPanel label="전기적 검사" />
            <TabPanel label="온도 검사" />
            <TabPanel label="기계적 검사" />
            <TabPanel label="기타" />
          </TabList>
        </div>
        <TabPanels>
          <TabPanel>
            <Electric />
          </TabPanel>
          <TabPanel>
            <Temp />
          </TabPanel>
          <TabPanel>
            <Machine />
          </TabPanel>
          <TabPanel>
            <Etc />
          </TabPanel>
        </TabPanels>
      </MyTab>
  );
}