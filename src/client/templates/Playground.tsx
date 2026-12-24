import { Alert, AlertDescription, AlertTitle } from "@alexgorbatchev/shadcn";
import { TriangleAlertIcon } from "lucide-react";
import { useRef, useState } from "react";
import type { ReactElement } from "react";
import type { ActionKind, ActionRequest, INodeSummary, IObservation } from "../../types.ts";
import { ActionForm } from "../components/ActionForm.tsx";
import type { ActionFormOperation } from "../components/ActionForm.tsx";
import { ObservationTabs } from "../components/ObservationTabs.tsx";
import { PageView } from "../components/PageView.tsx";
import { TopBar } from "../components/TopBar.tsx";
import { describeNode, readNotice } from "../format.ts";
import type { ActionReply, INotice } from "../types.ts";

interface IPlaygroundProps {
  initialObservation: IObservation | null;
  onAction: (action: ActionRequest) => Promise<ActionReply>;
}

const FIRST_URL = "https://news.ycombinator.com";
const READOUT_HINT = "Hover an element to see what Cyclade-1 thinks it is. Click to act on it.";
const PHONE_WIDTH = 600;

function readHint(observation: IObservation | null): string {
  return observation?.nodes.length ? READOUT_HINT : "";
}

export function Playground({ initialObservation, onAction }: IPlaygroundProps): ReactElement {
  const [observation, setObservation] = useState(initialObservation);
  const [notice, setNotice] = useState<INotice | null>(readNotice(initialObservation));
  const [pendingKind, setPendingKind] = useState<ActionKind | null>(null);
  const [url, setUrl] = useState(initialObservation ? initialObservation.url : FIRST_URL);
  const [target, setTarget] = useState("");
  const [text, setText] = useState("");
  const [readout, setReadout] = useState(readHint(initialObservation));
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);
  const isActing = useRef(false);
  const textRef = useRef<HTMLInputElement>(null);
  const isMobile = observation !== null && observation.viewport.width < PHONE_WIDTH;

  const act = async (action: ActionRequest): Promise<void> => {
    if (isActing.current) return;
    isActing.current = true;
    setPendingKind(action.kind);
    const reply = await onAction(action);
    isActing.current = false;
    setPendingKind(null);
    if (!("nodes" in reply)) {
      setNotice({ title: `The ${action.kind} action failed`, detail: reply.error });
      return;
    }
    setObservation(reply);
    setNotice(readNotice(reply));
    if (reply.url) setUrl(reply.url);
    setReadout(readHint(reply));
    setHighlightedIndex(null);
  };

  const activate = (node: INodeSummary): void => {
    setTarget(`@${node.idx}`);
    if (node.editable) {
      textRef.current?.focus();
      setReadout(`${describeNode(node)}\nTarget set — enter text and press Type.`);
      return;
    }
    if (node.interactive) void act({ kind: "click", target: node.idx });
  };

  const highlight = (node: INodeSummary): void => {
    setHighlightedIndex(node.idx);
    setReadout(describeNode(node));
  };

  const run = (operation: ActionFormOperation): void => {
    const handle = target.trim();
    if (!handle) {
      setNotice({ title: "No target", detail: "Pick an element (click a box) or enter an @id first." });
      return;
    }
    if (operation === "click") {
      void act({ kind: "click", target: handle });
      return;
    }
    void act({ kind: "type", target: handle, text, submit: operation === "submit" });
  };

  return (
    <div data-testid="Playground" className="flex min-h-dvh flex-col min-[1101px]:h-dvh">
      <TopBar
        url={url}
        isMobile={isMobile}
        isAddressFocused={!initialObservation}
        onUrlChange={setUrl}
        onAction={(action) => void act(action)}
      />
      <main className="grid min-h-0 flex-1 grid-cols-1 content-start min-[1101px]:grid-cols-[minmax(0,1fr)_520px] min-[1101px]:content-stretch">
        <PageView
          observation={observation}
          pendingKind={pendingKind}
          readout={readout}
          highlightedIndex={highlightedIndex}
          isMobile={isMobile}
          onPoint={(node) => setReadout(describeNode(node))}
          onActivate={activate}
        />
        <aside
          aria-label="Observation"
          className="flex min-h-0 min-w-0 flex-col border-t border-border bg-card min-[1101px]:border-t-0 min-[1101px]:border-l"
        >
          <ActionForm
            target={target}
            text={text}
            textRef={textRef}
            onTargetChange={setTarget}
            onTextChange={setText}
            onRun={run}
          />
          {notice && (
            <div data-testid="Playground--notice" className="px-4 pt-3">
              <Alert variant="destructive" role="alert">
                <TriangleAlertIcon />
                <AlertTitle>{notice.title}</AlertTitle>
                <AlertDescription>{notice.detail}</AlertDescription>
              </Alert>
            </div>
          )}
          <ObservationTabs
            observation={observation}
            highlightedIndex={highlightedIndex}
            onHighlight={highlight}
            onActivate={activate}
          />
        </aside>
      </main>
    </div>
  );
}
