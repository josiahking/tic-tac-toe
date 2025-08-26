const Game = require("../src/core/Game");
const Player = require("../src/models/Player");
const Bot = require("../src/models/Bot");
const Cli = require("../src/utils/Cli");

jest.mock("readline", () => {
    return {
        createInterface: jest.fn(),
    };
});

describe("CLI game interface", () => {
    let rlMock;

    beforeEach(() => {
        rlMock = {
            question: jest.fn(),
            close: jest.fn(),
        };
        const readline = require("readline");
        readline.createInterface.mockReturnValue(rlMock);
    });

    test("should ask for player name", () => {
    const cli = new Cli();
    rlMock.question.mockImplementationOnce((prompt, cb) => {
      expect(prompt).toMatch(/Enter your name/);
      cb("Bob");
    });

    // Spy on next step to prevent actual game loop
    jest.spyOn(cli, "askPlayerSymbol").mockImplementation(() => {});
    cli.start();
  });

  test("should ask for player symbol and validate input", () => {
    const cli = new Cli();

    rlMock.question
      .mockImplementationOnce((prompt, cb) => cb("Bob"))
      .mockImplementationOnce((prompt, cb) => {
        expect(prompt).toMatch(/Choose your symbol/);
        cb("X");
      });

    jest.spyOn(cli, "askBoardSize").mockImplementation(() => {});
    cli.start();
  });

  test("should ask for board size and initialize game", () => {
    const cli = new Cli();

    rlMock.question
      .mockImplementationOnce((prompt, cb) => cb("Bob"))
      .mockImplementationOnce((prompt, cb) => cb("X"))
      .mockImplementationOnce((prompt, cb) => cb("4"));

    jest.spyOn(cli, "playRound").mockImplementation(() => {});
    cli.start();

    expect(cli.game).toBeInstanceOf(Game);
    expect(cli.game.player).toBeInstanceOf(Player);
    expect(cli.game.player.symbol).toBe("X");
    expect(cli.game.bot).toBeInstanceOf(Bot);
    expect(cli.game.bot.symbol).toBe("O");
    expect(cli.game.board.size).toBe(4);
  });

  test("should start game loop by calling playRound", () => {
    const cli = new Cli();

    rlMock.question
      .mockImplementationOnce((prompt, cb) => cb("Bob"))
      .mockImplementationOnce((prompt, cb) => cb("X"))
      .mockImplementationOnce((prompt, cb) => cb("4"));

    const playRoundSpy = jest.spyOn(cli, "playRound").mockImplementation(() => {});
    cli.start();

    expect(playRoundSpy).toHaveBeenCalled();
  });
});