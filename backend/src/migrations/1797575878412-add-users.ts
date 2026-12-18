import { MigrationInterface, QueryRunner } from 'typeorm';
import { users } from '../mock/user.mock.js';

export class AddUsers1797575878412 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS users;`);

    await queryRunner.query(`
            CREATE TABLE users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                username VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL,
                role VARCHAR(255) NOT NULL,
                picture_file VARCHAR(255),
                password VARCHAR(255) NOT NULL DEFAULT 'password123',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            );
        `);

    const mockUserAdd = users
      .map(
        (user) =>
          `(
            '${user.name}', 
            '${user.username}', 
            '${user.email}', 
            '${user.role}', ${user.pictureFile ? `'${user.pictureFile}'` : 'NULL'}, 
            '${user.password}', 
            CURRENT_TIMESTAMP, 
            CURRENT_TIMESTAMP
            )`,
      )
      .join(', ');

    await queryRunner.query(`
            INSERT INTO users (name, username, email, role, picture_file, password, created_at, updated_at)
            VALUES ${mockUserAdd}
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP TABLE users
        `);
  }
}
