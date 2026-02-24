"use client";

import { MasterDetailTree, TreeNode } from "@/components/ui/tree";
import { TreeMasterType, TreeDetailType } from "../types";
import { useCommonCodePage } from "../commonCodePageContext";
import { useHeight } from "@/hooks/useHeight";

interface TreeProps {
  onSelectNode?: (
    node: TreeNode<TreeMasterType, TreeDetailType> | null,
  ) => void;
}

export default function Tree({ onSelectNode }: TreeProps) {
  const { selectedTree, setSelectedTree } = useCommonCodePage();
  const { height } = useHeight(100);

  const handleSelectNode = (
    node: TreeNode<TreeMasterType, TreeDetailType> | null,
  ) => {
    setSelectedTree(node);
    onSelectNode?.(node);
  };

  return (
    <MasterDetailTree<TreeMasterType, TreeDetailType>
      height={height}
      onSelectNode={handleSelectNode}
      selectedNodeId={selectedTree?.id}
      // renderDetailExtra={(detail) =>
      //   detail.isActive === 0 && (
      //     <span className="text-xs text-red-500">미사용</span>
      //   )
      // }
    />
  );
}
