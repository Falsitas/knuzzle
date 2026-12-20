"use client";

import { useActionState, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { addComment, type CommentFormFields, type CommentFormState } from "../actions";
import { COMMENT_LIMITS, SNS_CONSENT_OPTIONS } from "../validation";

const initialState: CommentFormState = {
  ok: true,
  message: "",
  fields: { nickname: "", favoriteSong: "", content: "", snsConsent: "" },
  key: 0,
};

/**
 * 공연 후기 이벤트 폼.
 * - showId: 어느 공연의 후기인지 (숨김 필드로 함께 제출)
 * - songOptions: "기억에 남는 곡" 입력 시 보여줄 추천 목록
 */
export function CommentForm({
  showId,
  songOptions = [],
}: {
  showId: number;
  songOptions?: string[];
}) {
  const [state, formAction, pending] = useActionState(addComment, initialState);

  return (
    <>
      {/* key 가 바뀌면 입력칸이 새로 그려져서, 성공 시 비워지고 실패 시 입력값이 유지됩니다 */}
      <FormBody
        key={state.key}
        fields={state.fields}
        formAction={formAction}
        pending={pending}
        showId={showId}
        songOptions={songOptions}
      />
      {state.message && (
        <p
          aria-live="polite"
          className={cn(
            "mt-4 text-center text-sm",
            state.ok ? "text-primary" : "text-destructive",
          )}
        >
          {state.message}
        </p>
      )}
    </>
  );
}

/** 입력칸 공통: 회색 네온 테두리, 입력 중에는 주황 (globals.css 의 .neon-field) */
const fieldWrap = "neon neon-soft neon-field";
const fieldInput =
  "neon-inner block w-full text-base text-foreground outline-none placeholder:text-muted-foreground";

function FormBody({
  fields,
  formAction,
  pending,
  showId,
  songOptions,
}: {
  fields: CommentFormFields;
  formAction: (formData: FormData) => void;
  pending: boolean;
  showId: number;
  songOptions: string[];
}) {
  // 필수 항목이 모두 채워졌을 때만 제출 버튼을 켭니다.
  const [complete, setComplete] = useState(
    Boolean(fields.nickname && fields.content && fields.snsConsent),
  );

  return (
    <form
      action={formAction}
      onChange={(e) => setComplete(e.currentTarget.checkValidity())}
      onInput={(e) => setComplete(e.currentTarget.checkValidity())}
      className="flex flex-col"
    >
      <input type="hidden" name="show" value={showId} />

      <Question number="01" title="이름 또는 닉네임" required htmlFor="nickname" description="이벤트 당첨자 발표에 사용됩니다.">
        <span className={cn(fieldWrap, "rounded-full")}>
          <input
            id="nickname"
            name="nickname"
            defaultValue={fields.nickname}
            placeholder="내 답변"
            maxLength={COMMENT_LIMITS.nickname}
            required
            autoComplete="nickname"
            className={cn(fieldInput, "h-12 px-5")}
          />
        </span>
      </Question>

      <Question number="02" title="오늘 가장 기억에 남는 곡은?" htmlFor="favoriteSong">
        <span className={cn(fieldWrap, "rounded-full")}>
          <input
            id="favoriteSong"
            name="favoriteSong"
            defaultValue={fields.favoriteSong}
            placeholder="내 답변"
            maxLength={COMMENT_LIMITS.favoriteSong}
            list="setlist-songs"
            autoComplete="off"
            className={cn(fieldInput, "h-12 px-5")}
          />
        </span>
        <datalist id="setlist-songs">
          {songOptions.map((title) => (
            <option key={title} value={title} />
          ))}
        </datalist>
      </Question>

      <Question
        number="03"
        title="오늘 너즐의 공연은 어떠셨나요?"
        required
        htmlFor="content"
        description="짧은 한마디도 좋고, 긴 이야기도 환영합니다."
      >
        <span className={cn(fieldWrap, "rounded-2xl")}>
          <textarea
            id="content"
            name="content"
            defaultValue={fields.content}
            placeholder="여러분의 이야기를 들려주세요."
            maxLength={COMMENT_LIMITS.content}
            required
            className={cn(fieldInput, "field-sizing-content min-h-32 resize-none px-5 py-4")}
          />
        </span>
      </Question>

      <fieldset className="flex flex-col gap-3 py-6">
        <legend className="contents">
          <QuestionTitle number="04" title="공연 후기 SNS 게시 동의" required />
        </legend>
        <p className="break-keep text-[13px] leading-relaxed text-muted-foreground">
          작성하신 후기는 너즐 공식 인스타그램 스토리 및 하이라이트에 게시될 수 있습니다.
        </p>
        <div className="mt-1 flex flex-col gap-3">
          {SNS_CONSENT_OPTIONS.map((option, i) => (
            <label key={option.value} className="flex cursor-pointer items-start gap-2.5 text-[15px]">
              <input
                type="radio"
                name="snsConsent"
                value={option.value}
                defaultChecked={fields.snsConsent === option.value}
                required={i === 0}
                className="mt-0.5 size-[18px] shrink-0 accent-primary"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        <p className="text-[13px] text-muted-foreground">
          게시 동의 여부는 이벤트 당첨에 영향을 주지 않습니다.
        </p>
      </fieldset>

      {/* 스팸 봇 방지용 숨김 필드 (사람에게는 보이지 않음) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {/* 필수 항목을 다 채우면 빨강~주황 네온으로 켜집니다 */}
      <button
        type="submit"
        disabled={!complete || pending}
        className={cn(
          "neon group mt-1.5 w-full rounded-full outline-none transition-transform duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:cursor-not-allowed enabled:active:scale-[0.98]",
          complete && !pending ? "neon-hot [--neon-glow:0.6]" : "neon-soft",
        )}
      >
        <span
          className={cn(
            "neon-inner flex h-[52px] items-center justify-center font-heading text-xl tracking-[0.08em]",
            complete && !pending ? "text-foreground" : "text-muted-foreground",
          )}
        >
          {pending ? "제출 중…" : "제출하기"}
          <span aria-hidden="true" className="neon-shine" />
        </span>
      </button>
    </form>
  );
}

function QuestionTitle({
  number,
  title,
  required,
}: {
  number: string;
  title: string;
  required?: boolean;
}) {
  return (
    <span className="flex items-baseline gap-2 break-keep text-base font-bold leading-snug">
      <span className="font-display text-[13px] font-semibold text-primary">{number}</span>
      <span>
        {title}
        {required && (
          <span className="ml-1 text-destructive" aria-label="필수">
            *
          </span>
        )}
      </span>
    </span>
  );
}

function Question({
  number,
  title,
  required,
  description,
  htmlFor,
  children,
}: {
  number: string;
  title: string;
  required?: boolean;
  description?: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 border-b py-6">
      <label htmlFor={htmlFor}>
        <QuestionTitle number={number} title={title} required={required} />
      </label>
      {description && <p className="-mt-1 text-[13px] text-muted-foreground">{description}</p>}
      {children}
    </div>
  );
}
