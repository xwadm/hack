#!/usr/bin/env python3
"""HackLabs 数据库初始化脚本。"""

import sqlite3
import os

DATABASE = os.path.join(os.path.dirname(__file__), 'data', 'hacklabs.db')
SCHEMA   = os.path.join(os.path.dirname(__file__), 'database', 'schema.sql')

def init():
    os.makedirs(os.path.dirname(DATABASE), exist_ok=True)
    if os.path.exists(DATABASE):
        os.remove(DATABASE)
        print("[-] 已删除旧数据库。")

    db = sqlite3.connect(DATABASE)
    with open(SCHEMA, 'r', encoding='utf-8') as f:
        db.executescript(f.read())
    db.commit()
    db.close()
    print("[+] 数据库初始化成功。")
    print(f"    路径: {DATABASE}")

    # 创建必要的目录
    for d in ['uploads', 'logs', os.path.join('static', 'files')]:
        os.makedirs(os.path.join(os.path.dirname(__file__), d), exist_ok=True)

    # 为路径遍历漏洞创建示例文本文件
    sample = os.path.join(os.path.dirname(__file__), 'static', 'files', 'readme.txt')
    with open(sample, 'w') as f:
        f.write("HackLabs 示例文件。\n测试方式: /files?file=readme.txt\n")

    print("[+] 目录和示例文件已创建。")

if __name__ == '__main__':
    init()