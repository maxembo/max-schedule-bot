import { Pool } from 'pg'

export class ScheduleService {
    
    #pool;

    constructor(){
        this.#pool = new Pool({
            database: 'schedule'
        });
    }

    async getGroupsAsync() {
        const list = await this.#pool.query('SELECT "Id", "GroupName" FROM "Groups"');

        return list;
    }

    async getTeachersAsync() {
        const list = await this.#pool.query('SELECT "Id", "Name" FROM "Teachers"');

        return list;
    }

    async getAuditoriesAsync() {
        const list = await this.#pool.query('SELECT "Id", "Name" FROM "Auditories"');

        return list;
    }

    async isValidGroupAsync(groupName){
        const find = await this.#pool.query('SELECT "Id", "GroupName" FROM "Groups" WHERE "GroupName" = $1', [groupName]);
        return find.rowCount > 0;
    }

    async isValidTeacherAsync(teacherName){
        const find = await this.#pool.query('SELECT "Id", "Name" FROM "Teachers" WHERE "Name" = $1', [teacherName]);
        return find.rowCount > 0;
    }
}