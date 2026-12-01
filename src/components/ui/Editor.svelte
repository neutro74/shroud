<script>
  // A code editor (CodeMirror 6) in Shroud's colours.
  import { onMount } from 'svelte';
  import { EditorView, basicSetup } from 'codemirror';
  import { EditorState, Compartment, Prec } from '@codemirror/state';
  import { keymap } from '@codemirror/view';
  import { indentWithTab } from '@codemirror/commands';
  import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
  import { tags as t } from '@lezer/highlight';
  import { javascript } from '@codemirror/lang-javascript';
  import { html } from '@codemirror/lang-html';
  import { css } from '@codemirror/lang-css';
  import { python } from '@codemirror/lang-python';
  import { cpp } from '@codemirror/lang-cpp';

  let { value = $bindable(''), lang = 'js', onrun = null, wrap = false } = $props();
  let host = $state();
  let view;
  const language = new Compartment();
  const LANGS = { js: () => javascript(), ts: () => javascript({ typescript: true }), html: () => html(), css: () => css(), python: () => python(), cpp: () => cpp() };

  const theme = EditorView.theme(
    {
      '&': { height: '100%', fontSize: '13px', backgroundColor: 'transparent', color: 'var(--text)' },
      '.cm-scroller': { fontFamily: 'var(--mono)', lineHeight: '1.6' },
      '.cm-content': { caretColor: 'var(--text)', padding: '12px 0' },
      '.cm-gutters': { backgroundColor: 'transparent', color: 'var(--faint)', border: 'none', paddingLeft: '6px' },
      '.cm-activeLineGutter': { backgroundColor: 'transparent', color: 'var(--muted)' },
      '.cm-activeLine': { backgroundColor: 'color-mix(in srgb, var(--text) 4%, transparent)' },
      '.cm-selectionBackground, &.cm-focused .cm-selectionBackground, ::selection': { backgroundColor: 'color-mix(in srgb, var(--accent) 28%, transparent) !important' },
      '.cm-cursor': { borderLeftColor: 'var(--text)', borderLeftWidth: '2px' },
      '&.cm-focused': { outline: 'none' },
      '.cm-matchingBracket': { backgroundColor: 'color-mix(in srgb, var(--accent) 22%, transparent)', outline: 'none' },
      '.cm-tooltip': { backgroundColor: 'var(--surface)', border: '1px solid var(--line)', borderRadius: '10px', overflow: 'hidden' },
      '.cm-tooltip-autocomplete > ul > li[aria-selected]': { backgroundColor: 'var(--hover)', color: 'var(--text)' },
      '.cm-foldPlaceholder': { backgroundColor: 'var(--surface2)', border: 'none', color: 'var(--muted)' },
      '.cm-panels': { backgroundColor: 'var(--surface)', color: 'var(--text)' },
    },
    { dark: true },
  );
  const colors = HighlightStyle.define([
    { tag: [t.keyword, t.controlKeyword, t.moduleKeyword, t.operatorKeyword], color: '#c792ea' },
    { tag: [t.string, t.special(t.string)], color: '#a5e075' },
    { tag: [t.number, t.bool, t.null], color: '#f78c6c' },
    { tag: [t.comment, t.lineComment, t.blockComment], color: '#6b6f86', fontStyle: 'italic' },
    { tag: [t.function(t.variableName), t.function(t.propertyName)], color: '#82aaff' },
    { tag: [t.definition(t.variableName)], color: '#e9e9f1' },
    { tag: [t.propertyName], color: '#8fd3ff' },
    { tag: [t.typeName, t.className], color: '#ffcb6b' },
    { tag: [t.tagName], color: '#ff7a93' },
    { tag: [t.attributeName], color: '#ffcb6b' },
    { tag: [t.operator, t.punctuation], color: '#89ddff' },
    { tag: [t.meta, t.processingInstruction], color: '#9c9eb0' },
  ]);

  onMount(() => {
    view = new EditorView({
      parent: host,
      state: EditorState.create({
        doc: value,
        extensions: [
          basicSetup,
          Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => (onrun?.(), true) }, { key: 'Mod-s', preventDefault: true, run: () => (onrun?.(), true) }])),
          keymap.of([indentWithTab]),
          language.of(LANGS[lang]?.() ?? []),
          theme,
          syntaxHighlighting(colors),
          ...(wrap ? [EditorView.lineWrapping] : []),
          EditorView.updateListener.of((u) => {
            if (u.docChanged) value = u.state.doc.toString();
          }),
        ],
      }),
    });
    return () => view.destroy();
  });

  // Outside changes (switching files) replace the text; typing here doesn't loop back.
  $effect(() => {
    const v = value;
    if (view && v !== view.state.doc.toString()) view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: v } });
  });
  $effect(() => {
    const l = lang;
    view?.dispatch({ effects: language.reconfigure(LANGS[l]?.() ?? []) });
  });
</script>

<div class="ed" bind:this={host}></div>

<style>
  .ed {
    height: 100%;
    min-height: 0;
    overflow: hidden;
  }
  .ed :global(.cm-editor) {
    height: 100%;
  }
</style>
