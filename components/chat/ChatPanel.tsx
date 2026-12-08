import { CHAT_UI_COPY } from '@/constants/pages/chat.constants';
import type { ChatMessage as ChatMessageType } from '@/types/chat.types';

import { ChatComposer } from './ChatComposer';
import { ChatError } from './ChatError';
import { ChatHeader } from './ChatHeader';
import { ChatMessage } from './ChatMessage';
import { ChatSuggestions } from './ChatSuggestions';
import { ChatTypingIndicator } from './ChatTypingIndicator';

import type { FormEvent, RefObject } from 'react';

type ChatPanelProps = Readonly<{
  messages: readonly ChatMessageType[];
  input: string;
  loading: boolean;
  error: string;
  inputRef: RefObject<HTMLInputElement | null>;
  onClose: () => void;
  onInput: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onSuggestion: (suggestion: string) => void;
}>;

export const ChatPanel = ({
  messages,
  input,
  loading,
  error,
  inputRef,
  onClose,
  onInput,
  onSubmit,
  onSuggestion,
}: ChatPanelProps) => {
  const panelRef = useRef<HTMLElement>(null);
  const transcriptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const phone = window.matchMedia?.('(width < 40.625rem)');
    const viewport = window.visualViewport;
    const root = document.documentElement;
    let restorePage: (() => void) | undefined;

    const resizePanel = () => {
      if (!phone?.matches || !viewport) return;
      panel.style.setProperty('--chat-viewport-top', `${viewport.offsetTop}px`);
      panel.style.setProperty('--chat-viewport-height', `${viewport.height}px`);
    };

    const updatePresentation = () => {
      restorePage?.();
      restorePage = undefined;
      panel.setAttribute('aria-modal', phone?.matches ? 'true' : 'false');
      if (!phone?.matches) return;

      const previousOverflow = root.style.overflow;
      root.style.overflow = 'hidden';
      const background = Array.from(document.body.children).filter(
        (element): element is HTMLElement =>
          element instanceof HTMLElement && !element.contains(panel) && !element.inert,
      );
      background.forEach((element) => (element.inert = true));
      resizePanel();
      restorePage = () => {
        root.style.overflow = previousOverflow;
        background.forEach((element) => (element.inert = false));
      };
    };

    updatePresentation();
    (phone?.matches ? panel : inputRef.current)?.focus({ preventScroll: true });
    phone?.addEventListener('change', updatePresentation);
    viewport?.addEventListener('resize', resizePanel);
    viewport?.addEventListener('scroll', resizePanel);

    return () => {
      restorePage?.();
      phone?.removeEventListener('change', updatePresentation);
      viewport?.removeEventListener('resize', resizePanel);
      viewport?.removeEventListener('scroll', resizePanel);
    };
  }, [inputRef]);

  useEffect(() => {
    const transcript = transcriptRef.current;
    if (transcript && messages.length > 1) transcript.scrollTop = transcript.scrollHeight;
  }, [messages, loading, error]);

  return (
    <section
      ref={panelRef}
      id="portfolio-assistant-dialog"
      aria-label={CHAT_UI_COPY.dialogLabel}
      aria-modal="false"
      role="dialog"
      tabIndex={-1}
      className="flex h-[min(650px,calc(100dvh-92px))] w-[min(430px,calc(100vw-24px))] flex-col overflow-hidden bg-surface max-phone:fixed max-phone:inset-x-0 max-phone:top-[var(--chat-viewport-top,0px)] max-phone:h-[var(--chat-viewport-height,100dvh)] max-phone:w-full phone:rounded-feature phone:border phone:border-border phone:shadow-feature"
    >
      <ChatHeader onClose={onClose} />
      <div
        ref={transcriptRef}
        className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-surface px-5 py-5 [scrollbar-color:var(--color-border-strong)_transparent] [scrollbar-width:thin] phone:bg-surface-raised sm:px-6"
      >
        {messages.map((message) => (
          <ChatMessage message={message} key={message.id} />
        ))}
        {messages.length === 1 ? <ChatSuggestions onSelect={onSuggestion} /> : null}
        {loading ? <ChatTypingIndicator /> : null}
        {error ? <ChatError error={error} /> : null}
      </div>
      <ChatComposer input={input} loading={loading} inputRef={inputRef} onInput={onInput} onSubmit={onSubmit} />
    </section>
  );
};
import { useEffect, useRef } from 'react';
