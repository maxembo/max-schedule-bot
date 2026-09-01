export function createGetGroupsHandler({ scheduleRepository }) {
	return async function getGroupsHandler(ctx) {
		const groups = await scheduleRepository.getGroupsAsync();

		if (groups.length === 0) {
			await ctx.reply("Список групп пустой");
			return;
		}
		const groupNames = groups
			.slice(0, 20)
			.map((group) => `• ${group.GroupName}`)
			.join("\n");

		await ctx.reply(`Первые 20 групп:\n${groupNames}`);
	};
}
