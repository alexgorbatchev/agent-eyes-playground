import { Button, ButtonGroup, Input } from "@alexgorbatchev/shadcn";
import type { ReactElement, RefObject, SubmitEvent } from "react";

export type ActionFormOperation = "type" | "submit" | "click";

interface IActionFormProps {
  target: string;
  text: string;
  textRef: RefObject<HTMLInputElement | null>;
  onTargetChange: (target: string) => void;
  onTextChange: (text: string) => void;
  onRun: (operation: ActionFormOperation) => void;
}

export function ActionForm({
  target,
  text,
  textRef,
  onTargetChange,
  onTextChange,
  onRun,
}: IActionFormProps): ReactElement {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    onRun("type");
  };

  return (
    <form
      data-testid="ActionForm"
      aria-label="Act on an element"
      className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-control-gap border-b border-border px-4 py-3 sm:grid-cols-[4.5rem_minmax(0,1fr)_auto]"
      onSubmit={handleSubmit}
    >
      <Input
        type="text"
        aria-label="Target element"
        placeholder="@id"
        autoComplete="off"
        value={target}
        onValueChange={onTargetChange}
      />
      <Input
        ref={textRef}
        type="text"
        aria-label="Text to type"
        placeholder="text to type"
        autoComplete="off"
        value={text}
        onValueChange={onTextChange}
      />
      <div className="col-span-2 sm:col-span-1">
        <ButtonGroup aria-label="Action">
          <Button type="submit" variant="outline">
            Type
          </Button>
          <Button type="button" variant="outline" onClick={() => onRun("submit")}>
            Type + Enter
          </Button>
          <Button type="button" variant="outline" onClick={() => onRun("click")}>
            Click
          </Button>
        </ButtonGroup>
      </div>
    </form>
  );
}
