import { createHelpMessage } from "../messages.js";
import { createBackToMainKeyboard } from "../selectionKeyboard.js";

export function createHelpHandler() {
	return async function helpHandler(ctx) {
		await ctx.reply(createHelpMessage(), {
			format: "markdown",
			attachments: createBackToMainKeyboard(),
		});
	};
}
