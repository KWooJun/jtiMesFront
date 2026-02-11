import MyTab, { TabList, TabPanel, TabPanels } from "@/components/ui/tab/myTab";
import Spec from "./tabs/spec";
import Visual from "./tabs/visual";
import Winding from "./tabs/electric/winding";
import Electric from "./tabs/electric/electric";
import Heater from "./tabs/electric/heater";
import Sensor from "./tabs/electric/sensor";
import ElectricWrapper from "./tabs/electric/electricWrapper";

export default function Tab() {
  return (
      <MyTab defaultTab={0}>
        <TabList>
          <TabPanel label="제품사양" />
          <TabPanel label="육안 검사" />
          <TabPanel label="전기적 검사" />
          <TabPanel label="기계적 검사" />
          <TabPanel label="메탈 베어링" />
          <TabPanel label="문제점 및 대책" />
        </TabList>
        <TabPanels>
          <TabPanel>
            <Spec />
          </TabPanel>
          <TabPanel>
            <Visual />
          </TabPanel>
          <TabPanel>
            <ElectricWrapper>
              <Winding />
              <Electric />
              <Sensor order={0} />
              <Sensor order={1} />
              <Heater />
            </ElectricWrapper>
          </TabPanel>
        </TabPanels>
      </MyTab>
  );
}