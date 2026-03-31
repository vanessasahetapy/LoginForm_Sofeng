public function up(): void
{
    Schema::create('users', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->string('email')->unique();
        $table->string('password');
        $table->enum('role', ['admin', 'manager', 'user'])->default('user');
        $table->rememberToken();
        $table->timestamps();
    });
}