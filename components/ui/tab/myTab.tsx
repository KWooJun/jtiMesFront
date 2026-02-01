"use client";

import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import React, {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
} from "react";

const TabContext = createContext(null);

export default function MyTab({
  children,
  defaultTab = 0,
  tab,
  onTabChange,
  open = true,
}: {
  children: React.ReactNode;
  defaultTab: number;
}) {
  const [internalTab, setInternalTab] = useState(defaultTab);
  const [isOpen, setIsOpen] = useState(open);
  const [height, setHeight] = useState(null);

  const activeTab = tab !== undefined ? tab : internalTab;
  const setActiveTab = onTabChange || setInternalTab;

  return (
    <TabContext.Provider
      value={{ activeTab, setActiveTab, isOpen, setIsOpen, height, setHeight }}
    >
      <div className="w-full relative drop-shadow-sm">{children}</div>
    </TabContext.Provider>
  );
}

const TabList = ({ children }) => {
  const context = useContext(TabContext);

  if (!context) {
    throw new Error("TabList must be used within a Tabs component");
  }

  const { activeTab, setActiveTab, isOpen, setIsOpen } = context;

  const tabs = React.Children.map(children, (child, index) => {
    if (!React.isValidElement(child)) return null;

    const childElement = child as React.ReactElement<{ label?: string }>;
    const label: string = childElement.props.label || `파일 ${index + 1}`;

    return (
      <button
        key={index}
        className={`
    relative px-4 py-2 text-xs font-medium transition-all duration-200 min-w-30 rounded-tl-2xl rounded-tr-sm hover:cursor-pointer
    ${
      activeTab === index
        ? "bg-white text-gray-700 z-30"
        : ` text-gray-600 hover:bg-gray-50 -mr-2 z-10 ${index === 0 || "shadow-[-4px_0_6px_-1px_rgba(0,0,0,0.1)]"} bg-gray-200`
    }
  `}
        onClick={() => setActiveTab(index)}
      >
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              activeTab === index ? "bg-brand-secondary" : "bg-gray-400"
            }`}
          ></div>
          {label}
        </div>
      </button>
    );
  });

  return (
    <div className="flex">
      {tabs}
      <button
        className="relative px-4 py-2 text-xs font-medium transition-all duration-200 w-12 rounded-tr-2xl rounded-tl-sm  bg-gray-200 ml-4 hover:cursor-pointer hover:bg-gray-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-center gap-2">
          {isOpen ? <ChevronUpIcon size={16} /> : <ChevronDownIcon size={16} />}
        </div>
      </button>
      <div className="flex-1 border-gray-300" />
    </div>
  );
};

const TabPanels = ({ children }: { children: React.ReactNode }) => {
  const context = useContext(TabContext);

  if (!context) {
    throw new Error("TabPanels must be used within a Tabs component");
  }

  const { activeTab, isOpen, setIsOpen, height, setHeight } = context;
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [startHeight, setStartHeight] = useState(0);
  const contentRef = useRef(null);
  const [maxHeight, setMaxHeight] = useState(null);
  const prevMaxHeightRef = useRef(null);
  const isAtMaxRef = useRef(false);

  // height가 maxHeight와 같은지 추적
  useEffect(() => {
    isAtMaxRef.current = height === maxHeight;
  }, [height, maxHeight]);

  // 컨텐츠의 실제 높이를 측정
  useEffect(() => {
    if (contentRef.current && isOpen) {
      const measureHeight = () => {
        requestAnimationFrame(() => {
          if (!contentRef.current) return;

          // 스크롤 위치 저장
          const scrollTop = contentRef.current.scrollTop;

          const originalHeight = contentRef.current.style.height;
          contentRef.current.style.height = "auto";
          const contentHeight = contentRef.current.scrollHeight;
          contentRef.current.style.height = originalHeight;

          const oldMaxHeight = prevMaxHeightRef.current;

          if (oldMaxHeight !== contentHeight) {
            prevMaxHeightRef.current = contentHeight;
            setMaxHeight(contentHeight);
            // height가 null이거나, 최대값이거나, 컨텐츠보다 클 때만 업데이트
            if (
              height === null ||
              isAtMaxRef.current ||
              height > contentHeight
            ) {
              setHeight(contentHeight);
            }
          }

          // 스크롤 위치 복원
          contentRef.current.scrollTop = scrollTop;
        });
      };

      measureHeight();

      // ResizeObserver로 콘텐츠 크기 변화 감지
      const resizeObserver = new ResizeObserver(() => {
        measureHeight();
      });

      // MutationObserver로 DOM 변화 감지 (테이블 행 추가/삭제 등)
      const mutationObserver = new MutationObserver(() => {
        measureHeight();
      });

      resizeObserver.observe(contentRef.current);
      mutationObserver.observe(contentRef.current, {
        childList: true,
        subtree: true,
      });

      return () => {
        resizeObserver.disconnect();
        mutationObserver.disconnect();
      };
    }
  }, [activeTab, isOpen, children]);

  const handleMouseDown = (e) => {
    e.preventDefault();
    const startClientY = e.clientY;
    let hasMoved = false;

    const handleMove = (moveEvent) => {
      const delta = Math.abs(moveEvent.clientY - startClientY);
      if (delta > 5) {
        hasMoved = true;
        setIsDragging(true);
        setStartY(moveEvent.clientY);
        setStartHeight(height || maxHeight);
        document.body.style.cursor = "grabbing";
        document.removeEventListener("mousemove", handleMove);
        document.removeEventListener("mouseup", handleUp);
      }
    };

    const handleUp = () => {
      if (!hasMoved) {
        setIsOpen(false);
      }
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseup", handleUp);
    };

    document.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseup", handleUp);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    document.body.style.cursor = "grabbing";
    const delta = e.clientY - startY;
    const newHeight = Math.max(
      30,
      Math.min(maxHeight, (height || maxHeight) + delta),
    );
    setHeight(newHeight);
    setStartY(e.clientY);
    setStartHeight(newHeight);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    document.body.style.cursor = "";
    if (height <= 30) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isDragging) {
      // document.body.style.userSelect = 'none';
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        // document.body.style.userSelect = '';
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, startY, startHeight, maxHeight]);

  const handleClosedMouseDown = (e) => {
    e.preventDefault();
    const startClientY = e.clientY;
    let hasMoved = false;

    const handleMove = (moveEvent) => {
      const delta = moveEvent.clientY - startClientY;
      if (Math.abs(delta) > 5) {
        hasMoved = true;
        setIsOpen(true);
        setIsDragging(true);
        setStartY(moveEvent.clientY);
        setStartHeight(maxHeight || 0);
        document.body.style.cursor = "grabbing";
        document.removeEventListener("mousemove", handleMove);
        document.removeEventListener("mouseup", handleUp);
      }
    };

    const handleUp = () => {
      if (!hasMoved) {
        setIsOpen(true);
        setHeight(maxHeight);
      }
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseup", handleUp);
    };

    document.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseup", handleUp);
  };

  const childrenArray = React.Children.toArray(children);
  const activeChild = childrenArray[activeTab];

  return (
    <div className="relative">
      {isOpen ? (
        <div
          ref={contentRef}
          className="bg-white rounded-b-lg rounded-tr-sm p-3 overflow-auto"
          style={{ height: height ? `${height}px` : "auto" }}
        >
          {activeChild}
        </div>
      ) : (
        <div className="bg-white rounded-b-lg rounded-tr-sm h-4 transition-all duration-300"></div>
      )}
      <div
        className='absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-16 h-1.5 cursor-grab hover:bg-gray-600 z-50 bg-gray-400 rounded-full transition-all duration-200 before:content-[""] before:absolute before:inset-y-[-12px] before:inset-x-0'
        onMouseDown={isOpen ? handleMouseDown : handleClosedMouseDown}
      />
    </div>
  );
};

const TabPanel = ({
  children,
}: {
  children?: React.ReactNode;
  label?: string;
}) => {
  return <div className="flex flex-col gap-6">{children}</div>;
};

MyTab.List = TabList;
MyTab.Panels = TabPanels;
MyTab.Panel = TabPanel;

export { TabList, TabPanels, TabPanel };
