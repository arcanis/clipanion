export enum SpecialToken {
  StartOfInput = `\u0000`,
  EndOfInput = `\u0001`,
  EndOfPartialInput = `\u0002`,
}

export enum NodeType {
  InitialNode = 0,
  SuccessNode = 1,
  ErrorNode = 2,
  CustomNode = 3,
}

export const HELP_COMMAND_INDEX = -1;

export const HELP_REGEX = /^(-h|--help)(?:=([0-9]+))?$/;
export const OPTION_REGEX = /^(--[a-z]+(?:-[a-z]+)*|-[a-zA-Z]+)$/;
export const BATCH_REGEX = /^-[a-zA-Z]{2,}$/;
export const BINDING_REGEX = /^([^=]+)=([\s\S]*)$/;
export const NEGATIVE_NUMBER_REGEX = /^-(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;

export const IS_DEBUG = process.env.DEBUG_CLI === `1`;
