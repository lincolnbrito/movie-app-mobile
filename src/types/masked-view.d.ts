declare module "@react-native-masked-view/masked-view" {
  import * as React from "react";
  import { ViewProps } from "react-native";

  export interface MaskedViewProps extends ViewProps {
    children: React.ReactNode;
    maskElement: React.ReactElement;
    androidRenderingMode?: "software" | "hardware";
  }

  export default class MaskedView extends React.Component<MaskedViewProps> {}
}
