import { Injectable } from '@nestjs/common';
import * as xlsx from 'xlsx';

@Injectable()
export class HandleFileService {
  readFile(fileBuffer: Buffer): unknown[] {
    const workbook = xlsx.read(fileBuffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    const jsonData = xlsx.utils.sheet_to_json(worksheet);
    return jsonData;
  }
}
