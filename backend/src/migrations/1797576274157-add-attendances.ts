import { MigrationInterface, QueryRunner } from 'typeorm';
import { attendances } from '../mock/attendance.mock.js';

export class AddAttendances1797576274157 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS attendances;`);

    await queryRunner.query(`
            CREATE TABLE attendances (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                date DATETIME NOT NULL,
                file_name VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id)
            );
        `);

    const mockAttendanceAdd = attendances
      .map(
        (attendance) =>
          `(
                        ${attendance.userId},
                        '${attendance.date.toLocaleString('sv-SE', { timeZone: 'Asia/Bangkok' })}',
                        ${attendance.fileName ? `'${attendance.fileName}'` : 'NULL'},
                        CURRENT_TIMESTAMP,
                        CURRENT_TIMESTAMP
                    )`,
      )
      .join(', ');

    if (mockAttendanceAdd.length > 0) {
      await queryRunner.query(`
                INSERT INTO attendances (user_id, date, file_name, created_at, updated_at)
                VALUES ${mockAttendanceAdd}
            `);
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP TABLE attendances
        `);
  }
}
