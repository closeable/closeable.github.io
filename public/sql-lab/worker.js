// sql.js 1.13.0, vendored from npm. See ./vendor/LICENSE.
importScripts('./vendor/sql-wasm.js');
const ready = initSqlJs({ locateFile: name => new URL('./vendor/' + name, self.location.href).href });
self.onmessage = async ({ data }) => {
  let db;
  try {
    const SQL = await ready;
    db = new SQL.Database();
    db.run(`CREATE TABLE orders(id INTEGER PRIMARY KEY, user_id INTEGER, status TEXT, amount INTEGER);
      WITH RECURSIVE seq(n) AS (VALUES(1) UNION ALL SELECT n+1 FROM seq WHERE n<12000)
      INSERT INTO orders SELECT n, ((n-1)%600)+1, CASE WHEN (n/600)%5=0 THEN 'pending' ELSE 'paid' END, 100+(n*37)%9900 FROM seq;`);
    const query = String(data).trim();
    if (query.length > 4000 || !/^(select|with)\b/i.test(query)) throw Error('请输入一条 SELECT 或 WITH 查询（最多 4000 字）。');
    function plan() {
      // Only compile EXPLAIN QUERY PLAN, never execute the supplied query or a trailing statement.
      const iterator = db.iterateStatements('EXPLAIN QUERY PLAN ' + query);
      const stmt = iterator.next().value;
      const details = [];
      while (stmt.step()) details.push(stmt.get()[3]);
      if (!iterator.next().done) throw Error('一次只能对比一条查询。');
      return details;
    }
    const before = plan();
    db.run('CREATE INDEX idx_orders_user_status ON orders(user_id, status)');
    const after = plan();
    self.postMessage({before, after});
  } catch (e) { self.postMessage({error:String(e.message || e)}); }
  finally { if(db) db.close(); }
};
