// SPDX-License-Identifier: AGPL-3.0-or-later
import type { FC } from "hono/jsx";
import type { WallRequest } from "../lib/database";
import { countryName, type Lang, type T } from "../lib/i18n";
import { CardList } from "./card";
import { SupportLink, SupportPanel } from "./support";
import { MAX_BODY, MAX_NAME } from "../lib/rules";

export type FormValues = { kind: string; name: string; body: string; hideCountry: boolean };

export const emptyForm = (): FormValues => ({ kind: "self", name: "", body: "", hideCountry: false });

/** `country` is the visitor's country as the platform reports it, or null when it is not known. */
type Props = {
  lang: Lang; t: T; values: FormValues; country: string | null; error?: string; siteKey: string;
  /** Show the support panel beside a refusal. */
  crisis?: boolean;
  /** The revise prompt: the classifier's fixable category. */
  revise?: string;
};

// Which field an error is about, so the field can say it is invalid and point to the message.
const BODY_ERRORS = new Set(["empty", "too_long", "link", "email", "phone", "handle"]);
const NAME_ERRORS = new Set(["name_long", "name_contact"]);
const describe = (own: string, invalid: boolean) => (invalid ? `form-error ${own}` : own);

export const PostForm: FC<Props> = ({ lang, t, values, country, error, siteKey, crisis, revise }) => (
  <>
    <h1>{t("ask_for_prayer")}</h1>
    {crisis ? <SupportPanel t={t} /> : null}
    {error ? (
      <div class="notice error" role="alert" id="form-error">
        <strong>{t("err_title")}</strong>
        <p>{t(`err_${error}`)}</p>
      </div>
    ) : null}
    {revise ? (
      <div class="notice" role="alert">
        <strong>{t("revise_title")}</strong>
        <p>{t(`revise_${revise}`)}</p>
        <p class="buttons">
          <a class="btn" href="#body">
            {t("revise_edit")}
          </a>
          <button class="btn" type="submit" form="post-form" name="as_is" value="1">
            {t("revise_as_is")}
          </button>
        </p>
      </div>
    ) : null}
    <form method="post" action={`/${lang.code}/new`} class="stack" id="post-form">
      {/* After the revise prompt, the next try is the second: a fixable result is then held, not prompted again. */}
      {revise ? <input type="hidden" name="attempt" value="2" /> : null}
      <fieldset>
        <legend>{t("form_kind")}</legend>
        {(["self", "other", "event"] as const).map((k) => (
          <label class="choice">
            <input type="radio" name="kind" value={k} checked={values.kind === k} required /> {t(`form_kind_${k}`)}
          </label>
        ))}
      </fieldset>
      <div>
        <label for="name">{t("form_name")}</label>
        <input id="name" name="name" value={values.name} maxlength={MAX_NAME} autocomplete="off"
          aria-describedby={describe("name-help", NAME_ERRORS.has(error ?? ""))} aria-invalid={NAME_ERRORS.has(error ?? "") ? "true" : undefined} />
        <p class="help" id="name-help">
          {t("form_name_help")}
        </p>
      </div>
      <div>
        <label for="body">{t("form_body")}</label>
        <textarea id="body" name="body" rows={6} maxlength={MAX_BODY} required dir="auto" data-count
          aria-describedby={describe("body-help", BODY_ERRORS.has(error ?? ""))} aria-invalid={BODY_ERRORS.has(error ?? "") ? "true" : undefined}>
          {values.body}
        </textarea>
        <p class="help" id="body-help">
          {t("form_body_help")} <span data-counter aria-live="polite"></span>
        </p>
      </div>
      {countryName(lang.code, country) ? (
        <div>
          <p>
            {t("form_country_note")} <strong>{countryName(lang.code, country)}</strong>
          </p>
          <label class="choice">
            <input type="checkbox" name="hide_country" value="1" checked={values.hideCountry} /> {t("form_country_hide")}
          </label>
        </div>
      ) : null}
      <div class="notice">
        <strong>{t("form_rules")}</strong>
        <ul class="rules">
          <li>{t("rule_contact")}</li>
          <li>{t("rule_money")}</li>
          <li>{t("rule_preach")}</li>
        </ul>
      </div>
      <input type="hidden" name="device" value="" data-device />
      <div class="cf-turnstile" data-sitekey={siteKey} data-language={lang.code}></div>
      <noscript>
        <p class="notice">{t("form_needs_js")}</p>
      </noscript>
      <p>
        <button class="btn-primary" type="submit">
          {t("form_submit")}
        </button>
      </p>
    </form>
  </>
);

export const PostingClosed: FC<{ lang: Lang; t: T }> = ({ lang, t }) => (
  <>
    <h1>{t("ask_for_prayer")}</h1>
    <p class="notice">{t("posting_closed")}</p>
    <p>
      <a href={`/${lang.code}`}>{t("back_to_wall")}</a>
    </p>
  </>
);

type ConfirmationProps = {
  lang: Lang; t: T; link: string; token: string; id: string; waiting: WallRequest[]; now: number;
  published: boolean; crisis: boolean; declined: boolean; unattended: boolean;
};

export const Confirmation: FC<ConfirmationProps> = ({ lang, t, link, token, id, waiting, now, published, crisis, declined, unattended }) => (
  <>
    <h1>{t("confirm_title")}</h1>
    {crisis ? <SupportPanel t={t} unattended={unattended} /> : null}
    {published ? <p class="notice">{t("published_now")}</p> : null}
    {declined && !crisis ? <p class="notice">{t("declined_unattended")}</p> : null}
    <div class="notice stack" data-remember={token} data-posted={id}>
      <div>
        <label for="link">{t("confirm_link")}</label>
        <input id="link" value={link} readonly dir="ltr" />
      </div>
      <p>{t("confirm_keep")}</p>
      <p class="buttons">
        <button class="btn" type="button" data-copy="link" data-copied={t("copied")} hidden>
          {t("copy_link")}
        </button>
        <a class="btn" href={link}>
          {t("open_my_request")}
        </a>
      </p>
    </div>
    <SupportLink lang={lang} t={t} />
    {/* Pray while you wait (Revision 2.2, change 5). Nothing about the author's request depends on it. */}
    {waiting.length ? (
      <>
        <h2>{t("wait_title")}</h2>
        <CardList rows={waiting} t={t} lang={lang} now={now} back={`/${lang.code}`} />
      </>
    ) : null}
    <p>
      <a href={`/${lang.code}`}>{t("back_to_wall")}</a>
    </p>
  </>
);
